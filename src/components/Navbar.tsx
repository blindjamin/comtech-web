import { useState, useEffect } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { ArrowRight, List, X } from '@phosphor-icons/react'
import { BrandMark } from './BrandMark'
import { NAV_LINKS } from '../data/site'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'glass-surface bg-black/85 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-[72px] flex items-center justify-between gap-6">
          <a
            href="#"
            aria-label="COMTech Inicio"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] rounded-lg"
          >
            <BrandMark theme="dark" />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm text-zinc-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 px-4.5 py-2 text-sm font-semibold text-black transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF]"
            >
              <span>Hablemos</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? (
                <X size={20} weight="bold" aria-hidden="true" />
              ) : (
                <List size={20} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-white/10 bg-black/95"
            >
              <nav
                aria-label="Navegación móvil"
                className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-3"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 text-base font-medium text-zinc-200 hover:text-white border-b border-white/5 last:border-none"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contacto"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#635BFF] hover:bg-[#5348F5] px-4 py-3 text-sm font-medium text-white"
                >
                  <span>Hablemos</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  )
}
