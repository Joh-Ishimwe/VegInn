// /components/navbar.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, whatsappLink, generalWhatsappMessage } from '@/lib/site'

import { WhatsAppIcon } from '@/components/whatsapp-float'

// Custom Orders stays in the footer and is reached from the Products page and the home page.
const navItems = navLinks.filter((l) => l.href !== '/custom-orders')

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

const orderHref = whatsappLink(generalWhatsappMessage)

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  // Close the mobile menu after navigating, and on Escape.
  useEffect(() => setIsOpen(false), [pathname])
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="shrink-0" aria-label="VegInn home">
          <Image
            src="/brand/veginn-logo-header.png"
            alt="VegInn"
            width={636}
            height={235}
            priority
            className="h-10 w-auto lg:h-12"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {navItems.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`border-b-[3px] py-1.5 text-sm font-semibold transition-colors ${
                      active ? 'border-gold text-forest' : 'border-transparent text-charcoal hover:text-forest'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp hidden sm:inline-flex"
          >
            <WhatsAppIcon size={18} />
            Order on WhatsApp
          </a>
          <button
            type="button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-forest/10 xl:hidden"
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border/60 bg-white xl:hidden">
          <ul className="container-page flex flex-col py-3">
            {navItems.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`block border-l-4 px-3 py-3 text-base font-semibold ${
                      active ? 'border-gold bg-cream text-forest' : 'border-transparent text-charcoal'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
            <li className="pt-3 sm:hidden">
              <a href={orderHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                <WhatsAppIcon size={18} />
                Order on WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
