// /components/swoosh.tsx
// The golden yellow curved accent used under headings (see the brand colours in app/globals.css).
export function Swoosh({ className = 'w-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`block h-3 text-gold ${className}`}
      preserveAspectRatio="none"
    >
      <path d="M3 9C32 2.5 78 1.5 117 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
