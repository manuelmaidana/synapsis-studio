import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SERVICES } from '@/data/services'
import { fadeUp, stagger, scaleIn, VIEWPORT } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <Section id="precios" className="bg-background">
      <div className="container-section">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div variants={fadeUp} className="mb-4 flex justify-center">
            <Badge variant="primary">Inversión</Badge>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-semibold text-foreground mb-5 leading-[1.1]"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.025em' }}
          >
            Transparencia total<br />en cada etapa.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto">
            Sin sorpresas. Sin costos ocultos. Cada servicio tiene un alcance definido y un retorno esperado. La inversión en tu espacio es la que más rápido se amortiza.
          </motion.p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={scaleIn}
              className={cn(
                'relative flex flex-col rounded-2xl border p-7',
                service.featured
                  ? 'bg-foreground text-background border-foreground shadow-warm-lg'
                  : 'bg-background border-border/60 shadow-warm',
              )}
            >
              {service.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="accent" className="bg-accent text-accent-foreground border-0 shadow-warm">
                    Recomendado
                  </Badge>
                </div>
              )}

              <div className="mb-6">
                <p className={cn(
                  'text-xs font-medium tracking-[0.15em] mb-2',
                  service.featured ? 'text-background/50' : 'text-muted-foreground',
                )}>
                  {service.eyebrow}
                </p>
                <h3 className={cn(
                  'text-xl font-semibold mb-1',
                  service.featured ? 'text-background' : 'text-foreground',
                )}>
                  {service.name}
                </h3>
                <p className={cn(
                  'text-sm',
                  service.featured ? 'text-background/65' : 'text-muted-foreground',
                )}>
                  {service.subtitle}
                </p>
              </div>

              <div className={cn(
                'pb-6 mb-6 border-b',
                service.featured ? 'border-background/15' : 'border-border/60',
              )}>
                <span className={cn(
                  'text-3xl font-semibold',
                  service.featured ? 'text-background' : 'text-foreground',
                )}>
                  {service.price}
                </span>
                <span className={cn(
                  'text-xs ml-2',
                  service.featured ? 'text-background/55' : 'text-muted-foreground',
                )}>
                  {service.unit}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1" aria-label={`Incluye en ${service.name}`}>
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={14}
                      className={cn(
                        'mt-0.5 shrink-0',
                        service.featured ? 'text-accent' : 'text-primary',
                      )}
                      aria-hidden="true"
                    />
                    <span className={service.featured ? 'text-background/80' : 'text-muted-foreground'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={service.featured ? 'outline' : 'default'}
                className={cn(
                  'w-full',
                  service.featured && 'border-background/30 text-background [@media(hover:hover)]:hover:bg-background/10',
                )}
              >
                <a href={service.href}>
                  {service.cta} <ArrowRight size={14} aria-hidden="true" />
                </a>
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-xs text-muted-foreground mt-10"
        >
          Todos los precios en USD. Consultar opciones de pago en ARS. Los valores son orientativos y pueden variar según la complejidad del proyecto.
        </motion.p>

      </div>
    </Section>
  )
}
