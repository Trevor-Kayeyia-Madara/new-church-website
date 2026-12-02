import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Heart } from 'lucide-react'

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const navItems = [
    { href: '#top', label: 'Home' },
    { href: '#identity', label: 'About' },
    { href: '#ministries', label: 'Ministries' },
    { href: '#dominion', label: 'School' },
    { href: '#sermons', label: 'Sermons & Live' },
    { href: '#events', label: 'Events' },
  ]

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Logo + Branding */}
        <a href="#top" className="flex items-center gap-gutter-md shrink-0">
          <img 
            src="/logo.png" 
            alt="Deliverance Church International – Utawala Official Logo" 
            className="w-12 h-12 rounded-full object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title text-title-sm text-light-primary leading-tight">
              Deliverance Church International – Utawala
            </span>
            <span className="font-label text-label-sm uppercase text-light-secondary tracking-widest">
              The Church of Choice
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-md">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ${
                item.label === 'Home'
                  ? 'text-light-primary border-b-2 border-brand-gold pb-1'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Give Button + Mobile Menu */}
        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href="#involved"
            className="hidden md:inline-flex items-center justify-center gap-gutter-xs px-5 py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:bg-brand-gold transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <Heart size={16} className="text-title-md" aria-hidden="true" />
            <span className="font-label text-label-lg">Give</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-light-on-surface rounded hover:bg-light-surface-container transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileOpen && (
        <nav className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-page-margin py-4" aria-label="Mobile navigation">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-2 text-light-on-surface font-label text-label-lg hover:text-light-primary transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#involved"
            onClick={() => setIsMobileOpen(false)}
            className="mt-4 w-full flex items-center justify-center gap-2 bg-light-secondary-container text-light-on-secondary-container rounded-full px-5 py-2.5 font-label text-label-lg hover:bg-brand-gold transition-colors"
          >
            <Heart size={16} aria-hidden="true" />
            Give
          </a>
        </nav>
      )}
    </header>
  )
}
