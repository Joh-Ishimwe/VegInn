// /lib/products.ts
//
// SINGLE SOURCE OF TRUTH for VegInn Fresh products.
//
// This file is the "content management" layer: to add a product, change a
// description or set a price, edit the entries below and redeploy. Every
// product card, product page, WhatsApp order message and the sitemap read
// from here.
//
// Rules (from the business brief):
// - Never invent prices, stock availability or shelf life. Leave `price` as
//   null until the business confirms it; the site then shows "Price on request".
// - `confirmed: false` marks details (ingredients, storage) that still need
//   sign-off from the team. Unconfirmed details show a small
//   "Details being finalised" note instead of being presented as fact.

export type PackSize = '250 g' | '500 g'

export type ProductCategory = 'mix' | 'single'

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  shortDescription: string
  description: string
  image: string | null
  imageAlt: string
  /** Net weight printed on the pack. */
  netWeight: PackSize
  /** Pack sizes a customer can order. */
  sizes: PackSize[]
  ingredients: string[]
  storage: string
  preparation: string[]
  /** Price per size in RWF. null = not confirmed yet ("Price on request"). */
  price: Partial<Record<PackSize, number>> | null
  /** true once the team has signed off ingredients and storage text. */
  confirmed: boolean
  /** Shown as a small label on the card, e.g. "New". Optional. */
  label?: string
}

export const products: Product[] = [
  {
    slug: 'mixed-vegetables',
    name: 'Mixed Vegetables',
    category: 'mix',
    shortDescription: 'A versatile everyday mix for rice, stews, soups and family meals.',
    description:
      'A classic mix of cut green beans, green peas and diced carrots. Washed and ready to cook, it works in fried rice, stews, soups or as a quick side dish.',
    image: '/products/mixed-vegetables-pack.jpg',
    imageAlt: 'VegInn Fresh Mixed Vegetables pack with green beans, green peas and carrots',
    netWeight: '500 g',
    sizes: ['500 g'],
    ingredients: ['Green beans', 'Green peas', 'Carrots'],
    storage: 'Keep refrigerated (1–5 °C).',
    preparation: [
      'Boil or steam for 5–8 minutes until tender.',
      'Or add to rice, stews and sauces in the last 10 minutes of cooking.',
    ],
    price: null,
    confirmed: false,
  },
  {
    slug: 'garden-stir-fry-mix',
    name: 'Garden Stir-Fry Mix',
    category: 'mix',
    shortDescription: 'Perfect for stir-fries, steamed vegetables and meal preparation.',
    description:
      'A fresh mix of broccoli florets, carrot sticks and cut green beans. Everything is washed and chopped, so you can steam, boil or stir-fry it straight from the pack.',
    image: '/products/garden-stir-fry-pack.jpg',
    imageAlt: 'VegInn Fresh Garden Stir-Fry Mix pack with broccoli, carrots and green beans',
    netWeight: '500 g',
    sizes: ['500 g'],
    ingredients: ['Broccoli florets', 'Carrot sticks', 'Green beans'],
    storage: 'Keep refrigerated (1–5 °C).',
    preparation: [
      'Steam or boil for 4–6 minutes until just tender.',
      'Or stir-fry in a hot pan with a little oil, garlic and salt.',
    ],
    price: null,
    confirmed: false,
  },
  {
    slug: 'rainbow-pepper-mix',
    name: 'Rainbow Pepper Mix',
    category: 'mix',
    shortDescription: 'Add colour and flavour to omelettes, sauces, pizzas and more.',
    description:
      'Colourful chopped red, yellow and green bell peppers. Washed and ready to add to stir-fries, omelettes, sauces, pizzas and salads.',
    image: '/products/rainbow-pepper-pack.jpg',
    imageAlt: 'VegInn Fresh Rainbow Pepper Mix pack with chopped red, yellow and green bell peppers',
    netWeight: '250 g',
    sizes: ['250 g'],
    ingredients: ['Red bell peppers', 'Yellow bell peppers', 'Green bell peppers'],
    storage: 'Keep refrigerated (1–5 °C).',
    preparation: [
      'Add to a hot pan with a little oil and cook for 3–5 minutes.',
      'Or use raw in salads, or add to sauces and omelettes.',
    ],
    price: null,
    confirmed: false,
  },
]

export const categoryLabels: Record<ProductCategory, string> = {
  mix: 'Vegetable mixes',
  single: 'Individual chopped vegetables',
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getRelatedProducts(slug: string, limit = 3) {
  const current = getProduct(slug)
  const others = products.filter((p) => p.slug !== slug)
  // Same category first, then the rest.
  others.sort((a, b) => Number(b.category === current?.category) - Number(a.category === current?.category))
  return others.slice(0, limit)
}

export function formatPrice(product: Product, size: PackSize) {
  const value = product.price?.[size]
  return typeof value === 'number' ? `RWF ${value.toLocaleString('en-US')}` : null
}

/** The message pre-filled in WhatsApp when a customer taps "Order". */
export function orderMessage(product: Product, size?: PackSize, quantity = 1) {
  const sizeText = size ? ` (${size})` : ''
  const qtyText = size ? `, quantity: ${quantity}` : ''
  return `Hello VegInn, I would like to order VegInn Fresh ${product.name}${sizeText}${qtyText}. Please share the price and delivery details.`
}
