import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Heart, Menu, X } from 'lucide-react'

const aboutLinks = [
  { to: '/our-journey', label: 'Our Journey' },
  { to: '/pastoral-team', label: 'Pastoral Team' },
  { to: '/mission-vision', label: 'Mission & Vision' },
]

const navItems = [
  { to: '/sermons', label: 'Sermons & Live' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/prayer-giving', label: 'Prayer & Giving' },
]

export default function Header() {
  const { pathname } = useLocation()
  const isAboutPage = aboutLinks.some((item) => item.to === pathname)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false)
  const aboutRef = useRef(null)
  const aboutButtonRef = useRef(null)

  useEffect(() => {
    if (!isAboutOpen) return undefined

    function handlePointerDown(event) {
      if (!aboutRef.current?.contains(event.target)) {
        setIsAboutOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isAboutOpen])

  function closeMenus() {
    setIsAboutOpen(false)
    setIsMobileAboutOpen(false)
    setIsMobileOpen(false)
  }

  function handleAboutKeyDown(event) {
    if (event.key === 'Escape' && isAboutOpen) {
      setIsAboutOpen(false)
      aboutButtonRef.current?.focus()
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 xl:px-page-margin h-16 md:h-20 flex items-center justify-between gap-gutter-md">
        <Link to="/" onClick={closeMenus} className="flex items-center gap-gutter-md shrink-0">
          <img
            src="/logo.png"
            alt="Deliverance Church International – Utawala Official Logo"
            className="w-10 h-10 rounded-full object-contain shrink-0 md:w-11 md:h-11 xl:w-12 xl:h-12"
          />
          <span className="flex min-w-0 flex-col">
            <span className="font-title text-[12px] leading-tight text-light-primary sm:text-title-sm">
              <span className="sm:hidden">DC Utawala</span>
              <span className="hidden sm:inline lg:hidden">Deliverance Church – Utawala</span>
              <span className="hidden lg:inline xl:hidden">DC Utawala</span>
              <span className="hidden xl:inline">Deliverance Church International – Utawala</span>
            </span>
            <span className="font-label text-[9px] uppercase tracking-widest text-light-secondary sm:text-label-sm">
              <span className="hidden sm:inline">The Church of Choice</span>
            </span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-sm xl:gap-gutter-md">
          <Link
            to="/"
            className={`font-label text-label-md xl:text-label-lg whitespace-nowrap ${pathname === '/' ? 'text-light-primary border-b-2 border-brand-gold pb-1' : 'text-light-on-surface-variant hover:text-light-primary'}`}
          >
            Home
          </Link>
          <div className="relative" ref={aboutRef} onKeyDown={handleAboutKeyDown}>
            <button
              ref={aboutButtonRef}
              type="button"
              onClick={() => setIsAboutOpen((open) => !open)}
              aria-expanded={isAboutOpen}
              aria-controls="desktop-about-links"
              className={`inline-flex items-center gap-1 font-label text-label-md xl:text-label-lg whitespace-nowrap transition-colors duration-state-change ${isAboutPage ? 'text-light-primary border-b-2 border-brand-gold pb-1' : 'text-light-on-surface-variant hover:text-light-primary'}`}
            >
              About
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {isAboutOpen && (
              <ul
                id="desktop-about-links"
                className="absolute left-0 top-full mt-3 min-w-52 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-2 shadow-lg"
              >
                {aboutLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setIsAboutOpen(false)}
                      className="block rounded-md px-3 py-2 font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary focus-visible:outline-2 focus-visible:outline-brand-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link
            to="/ministries"
            aria-current={pathname === '/ministries' ? 'page' : undefined}
            className={`font-label text-label-md xl:text-label-lg whitespace-nowrap ${pathname === '/ministries' ? 'text-light-primary border-b-2 border-brand-gold pb-1' : 'text-light-on-surface-variant hover:text-light-primary'}`}
          >
            Ministries
          </Link>
          <Link
            to="/departments"
            aria-current={pathname === '/departments' ? 'page' : undefined}
            className={`font-label text-label-md xl:text-label-lg whitespace-nowrap ${pathname === '/departments' ? 'text-light-primary border-b-2 border-brand-gold pb-1' : 'text-light-on-surface-variant hover:text-light-primary'}`}
          >
            Departments
          </Link>
          {navItems.map((item) => (
            item.to ? (
              <Link
                key={item.to}
                to={item.to}
                aria-current={pathname === item.to ? 'page' : undefined}
                className={`font-label text-label-md xl:text-label-lg whitespace-nowrap transition-colors duration-state-change ${pathname === item.to ? 'text-light-primary border-b-2 border-brand-gold pb-1' : 'text-light-on-surface-variant hover:text-light-primary'}`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="font-label text-label-md xl:text-label-lg whitespace-nowrap text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
              >
                {item.label}
              </a>
            )
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="/prayer-giving#giving"
            onClick={closeMenus}
            className="lg:hidden inline-flex min-h-11 items-center justify-center rounded-full bg-light-secondary-container px-3.5 text-light-on-secondary-container"
          >
            <span className="font-label text-label-md">Give</span>
          </a>
          <a
            href="/prayer-giving#giving"
            className="hidden lg:inline-flex items-center justify-center gap-gutter-xs px-5 py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container hover:bg-brand-gold transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            <Heart size={16} aria-hidden="true" />
            <span className="font-label text-label-lg">Give</span>
          </a>
          <button
            type="button"
            className="lg:hidden min-h-11 min-w-11 p-2 text-light-on-surface rounded hover:bg-light-surface-container transition-colors"
            onClick={() => setIsMobileOpen((open) => !open)}
            aria-label={isMobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <nav
          id="mobile-navigation"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-5 sm:px-6 py-4"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                onClick={closeMenus}
                className="block py-2 text-light-on-surface font-label text-label-lg hover:text-light-primary"
              >
                Home
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setIsMobileAboutOpen((open) => !open)}
                aria-expanded={isMobileAboutOpen}
                aria-controls="mobile-about-links"
                className="flex w-full items-center justify-between py-2 text-light-on-surface font-label text-label-lg hover:text-light-primary"
              >
                About
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              {isMobileAboutOpen && (
                <ul id="mobile-about-links" className="ml-4 border-l border-light-outline-variant pl-3">
                  {aboutLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={closeMenus}
                        className="block py-2 text-light-on-surface-variant font-label text-label-lg hover:text-light-primary"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li>
              <Link
                to="/ministries"
                onClick={closeMenus}
                aria-current={pathname === '/ministries' ? 'page' : undefined}
                className="block py-2 text-light-on-surface font-label text-label-lg hover:text-light-primary"
              >
                Ministries
              </Link>
            </li>
            <li>
              <Link
                to="/departments"
                onClick={closeMenus}
                aria-current={pathname === '/departments' ? 'page' : undefined}
                className={`block py-2 font-label text-label-lg ${pathname === '/departments' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'}`}
              >
                Departments
              </Link>
            </li>
            {navItems.map((item) => (
              <li key={item.to || item.href}>
                {item.to ? (
                  <Link
                    to={item.to}
                    onClick={closeMenus}
                    aria-current={pathname === item.to ? 'page' : undefined}
                    className={`block py-2 font-label text-label-lg ${pathname === item.to ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    onClick={closeMenus}
                    className="block py-2 text-light-on-surface font-label text-label-lg hover:text-light-primary"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
