// /next.config.mjs
/** @type {import('next').NextConfig} */
// Type errors FAIL the build. `tsc --noEmit` passes cleanly, so there is no
// reason to ship code the type-checker has not approved.
const nextConfig = {
  // Removed products: keep old shared links working.
  async redirects() {
    return [
      { source: '/products/stir-fry-mix', destination: '/products', permanent: false },
      { source: '/products/carrot-cuts', destination: '/products', permanent: false },
      { source: '/products/green-beans', destination: '/products', permanent: false },
      { source: '/products/everyday-vegetable-mix', destination: '/products', permanent: false },
      { source: '/products/soup-mix', destination: '/products', permanent: false },
    ]
  },
}

export default nextConfig
