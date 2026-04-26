import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

function IconInstagram({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )
}

function IconLinkedin({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}
import { NAV_ITEMS } from '@/data/navigation'
import { SITE } from '@/constants/site'
import { fadeUp, stagger, VIEWPORT } from '@/lib/motion'

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-section py-16 md:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.08)}
          className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-12 md:gap-16 mb-12 md:mb-16"
        >
          {/* Brand column */}
          <motion.div variants={fadeUp}>
            <p className="font-semibold tracking-[0.12em] uppercase text-sm text-background mb-4">
              Synapsis Studio
            </p>
            <p className="text-background/55 text-sm leading-relaxed max-w-xs mb-6">
              {SITE.tagline}. Diseño bio-integral de interiores para hábitats de alto rendimiento. Buenos Aires, Argentina.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-background/10 flex items-center justify-center text-background/60 [@media(hover:hover)]:hover:bg-background/20 [@media(hover:hover)]:hover:text-background transition-colors"
                aria-label="Instagram de Synapsis Studio"
              >
                <IconInstagram size={16} />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-background/10 flex items-center justify-center text-background/60 [@media(hover:hover)]:hover:bg-background/20 [@media(hover:hover)]:hover:text-background transition-colors"
                aria-label="LinkedIn de Synapsis Studio"
              >
                <IconLinkedin size={16} />
              </a>
            </div>
          </motion.div>

          {/* Nav column */}
          <motion.div variants={fadeUp}>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-background/40 mb-5">
              Navegación
            </p>
            <ul className="space-y-3" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-background/60 [@media(hover:hover)]:hover:text-background transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact column */}
          <motion.div variants={fadeUp}>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-background/40 mb-5">
              Contacto
            </p>
            <ul className="space-y-3" role="list">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-background/60 [@media(hover:hover)]:hover:text-background transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phone}`}
                  className="text-sm text-background/60 [@media(hover:hover)]:hover:text-background transition-colors"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <p className="text-sm text-background/60">{SITE.location}</p>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background/35">
            © {new Date().getFullYear()} Synapsis Studio. Todos los derechos reservados.
          </p>
          <a
            href="#inicio"
            className="flex items-center gap-2 text-xs text-background/40 [@media(hover:hover)]:hover:text-background transition-colors"
            aria-label="Volver al inicio de la página"
          >
            Volver arriba <ArrowUp size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
