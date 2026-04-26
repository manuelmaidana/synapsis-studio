import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_ITEMS } from '@/data/navigation'
import { cn } from '@/lib/utils'
import { BIO_EASE } from '@/lib/motion'

export function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const close = () => setIsOpen(false)

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-bio',
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border/30 py-4'
            : 'bg-transparent py-6',
        )}
        style={{ paddingTop: 'max(env(safe-area-inset-top, 0px), 1rem)' }}
      >
        <nav className="container-section flex items-center justify-between" aria-label="Navegación principal">
          <a
            href="#inicio"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            aria-label="Synapsis Studio — inicio"
          >
            <span
              className={cn(
                'font-semibold tracking-[0.12em] uppercase text-sm transition-colors duration-300',
                scrolled ? 'text-foreground' : 'text-white',
              )}
            >
              Synapsis Studio
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'text-sm font-medium tracking-wide transition-colors duration-200 ease-bio',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded',
                    scrolled
                      ? 'text-muted-foreground [@media(hover:hover)]:hover:text-foreground'
                      : 'text-white/80 [@media(hover:hover)]:hover:text-white',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              variant={scrolled ? 'default' : 'outline'}
              size="sm"
              className={cn(
                !scrolled && 'border-white/40 text-white [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:hover:border-white',
              )}
            >
              <a href="#contacto">Contacto</a>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={cn(
              'md:hidden flex items-center justify-center w-11 h-11 rounded-lg transition-colors duration-200',
              scrolled
                ? 'text-foreground [@media(hover:hover)]:hover:bg-secondary'
                : 'text-white [@media(hover:hover)]:hover:bg-white/10',
            )}
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{   opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: BIO_EASE }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-10"
            style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            <motion.ul
              className="flex flex-col items-center gap-8"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
              role="list"
            >
              {NAV_ITEMS.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.4, ease: BIO_EASE }}
                >
                  <a
                    href={item.href}
                    onClick={close}
                    className="text-2xl font-semibold tracking-tight text-foreground [@media(hover:hover)]:hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4, ease: BIO_EASE }}
            >
              <Button asChild size="lg" onClick={close}>
                <a href="#contacto">Solicitar Auditoría</a>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
