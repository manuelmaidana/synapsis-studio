import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { TESTIMONIALS } from '@/data/testimonials'
import { fadeUp, stagger, scaleIn, VIEWPORT } from '@/lib/motion'

export function Testimonials() {
  return (
    <Section className="bg-secondary/30">
      <div className="container-section">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="mb-16 md:mb-20 max-w-xl"
        >
          <motion.div variants={fadeUp} className="mb-4">
            <Badge variant="primary">Testimonios</Badge>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-semibold text-foreground leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.025em' }}
          >
            El espacio habla.<br />Los clientes confirman.
          </motion.h2>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.12)}
          className="grid md:grid-cols-3 gap-7"
        >
          {TESTIMONIALS.map((t) => (
            <motion.blockquote
              key={t.id}
              variants={scaleIn}
              className="card-warm flex flex-col"
            >
              <Quote
                size={28}
                className="text-accent mb-5 shrink-0"
                aria-hidden="true"
              />
              <p className="text-foreground text-sm leading-relaxed flex-1 mb-8 italic">
                "{t.quote}"
              </p>
              <footer className="flex items-center gap-4 pt-5 border-t border-border/60">
                <img
                  src={t.image}
                  alt={t.alt}
                  className="w-11 h-11 rounded-full object-cover object-center shrink-0 border border-border/40"
                  loading="lazy"
                  width="44"
                  height="44"
                />
                <div>
                  <cite className="not-italic text-sm font-semibold text-foreground block">
                    {t.author}
                  </cite>
                  <span className="text-xs text-muted-foreground">{t.role}</span>
                  <span className="text-xs text-muted-foreground/60 ml-1">· {t.location}</span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>

      </div>
    </Section>
  )
}
