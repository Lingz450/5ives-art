import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Commission', to: '/commission' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Add background when scrolled past the hero
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#0a0a0a] border-b border-[#1f1f1f]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            onClick={() => setMobileOpen(false)}
          >
            {/* Text logo — CLIENT: replace with <img src="/logo.png" alt="5ives Art" /> when real logo is ready */}
            <span className="font-heading text-2xl tracking-widest text-white group-hover:text-brand-green transition-colors duration-200">
              5IVES{' '}
              <span className="text-brand-green">ART</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `font-body text-sm font-medium tracking-wider uppercase transition-colors duration-200 relative pb-1 ${
                      isActive
                        ? 'text-brand-green after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-brand-green after:rounded-full'
                        : 'text-white/70 hover:text-white'
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA button */}
          <div className="hidden md:block">
            <Link
              to="/commission"
              className="bg-brand-green hover:bg-brand-green-dark text-black font-body font-semibold text-sm px-5 py-2.5 rounded-sm tracking-wider uppercase transition-all duration-200"
            >
              Get A Pair
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-sm hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `font-heading text-5xl tracking-widest transition-colors duration-200 ${
                    isActive ? 'text-brand-green' : 'text-white hover:text-brand-green'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link
              to="/commission"
              onClick={() => setMobileOpen(false)}
              className="mt-4 bg-brand-green hover:bg-brand-green-dark text-black font-body font-bold text-base px-8 py-3 tracking-widest uppercase"
            >
              Get A Pair
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
