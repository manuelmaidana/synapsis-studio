import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SERVICES } from '@/data/services'
import { fadeUp, stagger, scaleIn, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Services() {
  return (
    <Section id="servicios" className="bg-secondary/40">
      <div className="container-section">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="mb-16 md:mb-20 max-w-2xl"
        >
          <motion.div variants={fadeUp} className="mb-4">
            <Badge variant="primary">Servicios</Badge>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-semibold text-foreground mb-5 leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.025em' }}
          >
            Cuatro caminos hacia el hábitat óptimo.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed">
            Desde un diagnóstico de 60 minutos hasta la gestión integral de una propiedad completa. Cada servicio está calibrado para un nivel de inversión y transformación diferente.
          </motion.p>
        </motion.div>

        {/* Services bento grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.09)}
          className="grid md:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={scaleIn}
              className={cn(
                'relative flex flex-col rounded-2xl border p-7 transition-shadow duration-300',
                service.featured
                  ? 'bg-primary text-primary-foreground border-primary shadow-warm-lg xl:scale-[1.02]'
                  : 'bg-background border-border/60 shadow-warm [@media(hover:hover)]:hover:shadow-warm-lg',
              )}
            >
              {/* Eyebrow + badge */}
              <div className="flex items-center justify-between mb-6">
                <span className={cn(
                  'text-xs font-medium tracking-[0.15em]',
                  service.featured ? 'text-primary-foreground/60' : 'text-muted-foreground',
                )}>
                  {service.eyebrow}
                </span>
                <Badge
                  variant={service.featured ? 'outline' : 'primary'}
                  className={service.featured ? 'border-primary-foreground/30 text-primary-foreground' : ''}
                >
                  {service.badge}
                </Badge>
              </div>

              {/* Name + subtitle */}
              <h3 className={cn(
                'text-xl font-semibold mb-1',
                service.featured ? 'text-primary-foreground' : 'text-foreground',
              )}>
                {service.name}
              </h3>
              <p className={cn(
                'text-sm mb-4',
                service.featured ? 'text-primary-foreground/70' : 'text-muted-foreground',
              )}>
                {service.subtitle}
              </p>

              {/* Description */}
              <p className={cn(
                'text-sm leading-relaxed mb-6 flex-1',
                service.featured ? 'text-primary-foreground/80' : 'text-muted-foreground',
              )}>
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-8" aria-label={`Incluye en ${service.name}`}>
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm">
                    <Check
                      size={14}
                      className={cn(
                        'mt-0.5 shrink-0',
                        service.featured ? 'text-primary-foreground/80' : 'text-primary',
                      )}
                      aria-hidden="true"
                    />
                    <span className={service.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Price + CTA */}
              <div className={cn(
                'pt-6 border-t',
                service.featured ? 'border-primary-foreground/20' : 'border-border/60',
              )}>
                <div className="mb-4">
                  <span className={cn(
                    'font-semibold',
                    service.featured ? 'text-primary-foreground' : 'text-foreground',
                    'text-2xl',
                  )}>
                    {service.price}
                  </span>
                  <span className={cn(
                    'text-xs ml-2',
                    service.featured ? 'text-primary-foreground/60' : 'text-muted-foreground',
                  )}>
                    {service.unit}
                  </span>
                </div>
                <Button
                  asChild
                  variant={service.featured ? 'outline' : 'default'}
                  className={cn(
                    'w-full',
                    service.featured && 'border-primary-foreground/40 text-primary-foreground [@media(hover:hover)]:hover:bg-primary-foreground/10',
                  )}
                >
                  <a href={service.href}>
                    {service.cta} <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </Section>
  )
}
