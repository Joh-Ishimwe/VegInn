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
    slug: 'bell-pepper-mix',
    name: 'Bell Pepper Mix',
    category: 'mix',
    shortDescription: 'Diced green, yellow and red bell peppers, washed and ready to cook.',
    description:
      'Colourful diced green, yellow and red bell peppers. Washed and chopped, ready to add to stir-fries, omelettes, sauces, pizzas and salads.',
    image: '/products/bell-pepper-mix.jpg',
    imageAlt: 'VegInn Fresh Bell Pepper Mix pack with diced green, yellow and red bell peppers',
    sizes: ['250 g', '500 g'],
    ingredients: ['Green bell pepper', 'Yellow bell pepper', 'Red bell pepper'],
    storage: 'Keep refrigerated (1–5 °C).',
    preparation: [
      'Add to a hot pan with a little oil and cook for 3–5 minutes.',
      'Or use raw in salads, or add to sauces and omelettes.',
    ],
    price: null,
    confirmed: false,
    label: 'Featured',
  },
  {
    slug: 'broccoli-veg-mix',
    name: 'Broccoli Veg Mix',
    category: 'mix',
    shortDescription: 'Broccoli, carrots and green beans, washed and cut for steaming or stir-frying.',
    description:
      'A fresh mix of broccoli florets, carrot sticks and cut green beans. Everything is washed and chopped, so you can steam, boil or stir-fry it straight from the pack.',
    image: '/products/broccoli-veg-mix.jpg',
    imageAlt: 'VegInn Fresh Broccoli Veg Mix pack with broccoli, carrots and green beans',
    sizes: ['250 g', '500 g'],
    ingredients: ['Broccoli', 'Carrots', 'Green beans'],
    storage: 'Keep refrigerated (1–5 °C).',
    preparation: [
      'Steam or boil for 4–6 minutes until just tender.',
      'Or stir-fry in a hot pan with a little oil, garlic and salt.',
    ],
    price: null,
    confirmed: false,
  },
  {
    slug: 'mixed-vegetables',
    name: 'Mixed Vegetables',
    category: 'mix',
    shortDescription: 'Green beans, green peas and diced carrots, ready for rice, stews and sides.',
    description:
      'A classic mix of cut green beans, green peas and diced carrots. Washed and ready to cook, it works in fried rice, stews, soups or as a quick side dish.',
    image: '/products/mixed-vegetables.jpg',
    imageAlt: 'VegInn Fresh Mixed Vegetables pack with green beans, green peas and carrots',
    sizes: ['250 g', '500 g'],
    ingredients: ['Green beans', 'Green peas', 'Carrots'],
    storage: 'Keep refrigerated (1–5 °C).',
    preparation: [
      'Boil or steam for 5–8 minutes until tender.',
      'Or add to rice, stews and sauces in the last 10 minutes of cooking.',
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
