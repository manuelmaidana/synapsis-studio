import { motion } from 'framer-motion'
import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { PILLARS, STATS } from '@/data/philosophy'
import { fadeUp, fadeLeft, fadeRight, stagger, scaleIn, VIEWPORT } from '@/lib/motion'

const PHILOSOPHY_IMAGE = 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1000&auto=format&fit=crop&q=85'

export function Philosophy() {
  return (
    <Section id="filosofia" className="bg-background overflow-hidden">
      <div className="container-section">

        {/* Top: headline + image — asymmetric split (DESIGN_VARIANCE=6) */}
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 items-center mb-24 lg:mb-32">

          {/* Text column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeUp} className="mb-4">
              <Badge variant="primary">Nuestra Filosofía</Badge>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-semibold text-foreground mb-6 leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', letterSpacing: '-0.025em' }}
            >
              Espacios que pagan<br />su propia inversión.
            </motion.h2>

            <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
              El entorno físico no es un fondo decorativo. Es un sistema activo que regula tu sistema nervioso, tu horario circadiano y tu capacidad de foco. Lo diseñamos con ese criterio.
            </motion.p>

            {/* Stats row */}
            <motion.div
              variants={stagger(0.08)}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-border/60"
            >
              {STATS.map((stat) => (
                <motion.div key={stat.value} variants={fadeUp}>
                  <p
                    className="font-semibold text-primary mb-1"
                    style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', letterSpacing: '-0.02em' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground leading-snug">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image — offset on desktop */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={fadeRight}
            className="relative lg:mt-16"
          >
            <div
              className="rounded-2xl overflow-hidden shadow-warm-lg border-warm"
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={PHILOSOPHY_IMAGE}
                alt="Interior con materiales orgánicos y biofilia integrada — diseño bio-integral Synapsis"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                width="1000"
                height="1250"
              />
            </div>
            {/* Floating accent tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 -left-6 bg-background rounded-xl p-5 shadow-warm-lg border-warm hidden md:block"
            >
              <p className="text-xs text-muted-foreground mb-1 tracking-wide">Enfoque</p>
              <p className="text-sm font-semibold text-foreground">Bio-Integral Design™</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Pillars grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="grid md:grid-cols-3 gap-8"
        >
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={scaleIn}
              className="card-warm group"
            >
              <Badge variant="sage" className="mb-4">{pillar.label}</Badge>
              <h3 className="text-lg font-semibold text-foreground mb-3">{pillar.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{pillar.body}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </Section>
  )
}
