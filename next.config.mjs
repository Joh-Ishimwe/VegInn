// /next.config.mjs
/** @type {import('next').NextConfig} */
// Type errors FAIL the build. `tsc --noEmit` passes cleanly, so there is no
// reason to ship code the type-checker has not approved.
const nextConfig = {
  // Removed products: keep old shared links working.
  async redirects() {
    return [
      // Renamed products (same item, new name)
      { source: '/products/broccoli-veg-mix', destination: '/products/garden-stir-fry-mix', permanent: true },
      { source: '/products/bell-pepper-mix', destination: '/products/rainbow-pepper-mix', permanent: true },
      // Removed products
      { source: '/products/stir-fry-mix', destination: '/products', permanent: false },
      { source: '/products/carrot-cuts', destination: '/products', permanent: false },
      { source: '/products/green-beans', destination: '/products', permanent: false },
      { source: '/products/everyday-vegetable-mix', destination: '/products', permanent: false },
      { source: '/products/soup-mix', destination: '/products', permanent: false },
    ]
  },
}

export default nextConfig
