// /components/order-panel.tsx
'use client'

import { useState } from 'react'
import { Minus, Plus, Phone } from 'lucide-react'
import { type PackSize, type Product, formatPrice, orderMessage } from '@/lib/products'
import { site, whatsappLink } from '@/lib/site'
import { WhatsAppIcon } from '@/components/whatsapp-float'

const MAX_QTY = 50

export function OrderPanel({ product }: { product: Product }) {
  const [size, setSize] = useState<PackSize>(product.sizes[0])
  const [qty, setQty] = useState(1)
  const price = formatPrice(product, size)

  const setQuantity = (value: number) => {
    if (Number.isNaN(value)) return
    setQty(Math.min(MAX_QTY, Math.max(1, Math.round(value))))
  }

  return (
    <div className="card p-5 md:p-6">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-charcoal">Choose a pack size</legend>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <label
              key={s}
              className={`cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-gold ${
                size === s ? 'border-forest bg-forest text-white' : 'border-forest/30 text-forest hover:border-forest'
              }`}
            >
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                onChange={() => setSize(s)}
                className="sr-only"
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="qty" className="mb-2 block text-sm font-semibold text-charcoal">
          Quantity (packs)
        </label>
        <div className="inline-flex items-center rounded-full border border-border bg-white">
          <button
            type="button"
            onClick={() => setQuantity(qty - 1)}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-cream disabled:opacity-40"
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <input
            id="qty"
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_QTY}
            value={qty}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-14 border-0 bg-transparent text-center text-base font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={() => setQuantity(qty + 1)}
            disabled={qty >= MAX_QTY}
            aria-label="Increase quantity"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-cream disabled:opacity-40"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        <span className="font-semibold text-charcoal">Price: </span>
        {price ?? 'Price on request. We confirm price and delivery on WhatsApp.'}
      </p>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <a
          href={whatsappLink(orderMessage(product, size, qty))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
          data-testid="order-whatsapp"
        >
          <WhatsAppIcon size={18} />
          Order on WhatsApp
        </a>
        <a href={site.phoneHref} className="btn-outline">
          <Phone size={16} aria-hidden="true" />
          Call to order
        </a>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        No online payment. Your order is confirmed with our team by WhatsApp or phone.
      </p>
    </div>
  )
}
