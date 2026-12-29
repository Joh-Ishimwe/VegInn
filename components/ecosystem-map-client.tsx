// /components/ecosystem-map-client.tsx
'use client'

import dynamic from 'next/dynamic'

// Leaflet needs the browser `window`, so the map loads only on the client.
const EcosystemMap = dynamic(() => import('@/components/EcosystemMap'), {
  ssr: false,
  loading: () => <div className="h-80 w-full animate-pulse bg-sage-light" aria-hidden="true" />,
})

export function EcosystemMapClient() {
  return (
    <div role="region" aria-label="Map of the VegInn network: partner farmers in Rwamagana, packing centre and retailers in Kimironko, Kigali">
      <EcosystemMap />
    </div>
  )
}
