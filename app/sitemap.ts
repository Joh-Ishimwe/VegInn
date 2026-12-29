import type { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { site } from '@/lib/site'

type Entry = MetadataRoute.Sitemap[number]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency']): Entry => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })

  return [
    page('', 1, 'weekly'),
    page('/products', 0.9, 'weekly'),
    ...products.map((p) => page(`/products/${p.slug}`, 0.8, 'weekly')),
    page('/custom-orders', 0.8, 'monthly'),
    page('/about', 0.8, 'monthly'),
    page('/farmers', 0.8, 'monthly'),
    page('/partners', 0.8, 'monthly'),
    page('/contact', 0.6, 'yearly'),
    page('/privacy', 0.2, 'yearly'),
    page('/terms', 0.2, 'yearly'),
  ]
}
