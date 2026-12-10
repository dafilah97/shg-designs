'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/Logo'

const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'Services', href: '/#services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Sesigo SEO', href: '/sesigo-seo' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-100">
      <nav className="wrap flex items-center justify-between h-[72px]" aria-label="Main">
        <Logo />

        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="py-3 font-medium text-brand-950 hover:text-brand-600">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/#contact" className="btn hidden lg:inline-flex">
          Get a quote
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden -mr-3 p-3 text-brand-950"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="lg:hidden wrap border-t border-brand-100 pt-2 pb-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg font-medium text-brand-950 border-b border-brand-100"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn w-full mt-5">
            Get a quote
          </Link>
        </div>
      )}
    </header>
  )
}
