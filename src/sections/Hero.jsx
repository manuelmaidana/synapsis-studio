import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BIO_EASE, stagger, fadeUp } from '@/lib/motion'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&auto=format&fit=crop&q=85'

const words = ['Evolucionando', 'el hábitat', 'humano.']

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y     = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] flex items-end overflow-hidden"
      aria-label="Synapsis Studio — Hero"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 will-change-motion"
        style={{ y }}
        aria-hidden="true"
      >
        <img
          src={HERO_IMAGE}
          alt="Interior cálido y minimalista diseñado con principios bio-integrales"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchpriority="high"
          width="1800"
          height="1200"
        />
        {/* Warm gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(16,14%,8%)/85%] via-[hsl(16,14%,10%)/40%] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(16,14%,8%)/50%] to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 container-section pb-16 md:pb-24 lg:pb-32 w-full"
        style={{ opacity }}
      >
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          animate="visible"
          variants={stagger(0.12)}
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="text-white/60 text-xs font-medium tracking-[0.2em] uppercase mb-6"
          >
            Diseño Bio-Integral de Interiores · Buenos Aires
          </motion.p>

          {/* H1 — staggered words */}
          <h1 className="sr-only">Evolucionando el hábitat humano.</h1>
          <motion.div
            className="font-semibold text-white mb-8 leading-[1.05]"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
            aria-hidden="true"
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden:  { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: BIO_EASE, delay: i * 0.1 } },
                }}
                className="block"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="text-white/65 text-base md:text-lg leading-relaxed max-w-lg mb-10"
          >
            Espacios que pagan su propia inversión. Transformamos hábitats residenciales y comerciales en activos de bienestar cognitivo y rendimiento biológico.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="#proyectos">Ver Proyectos</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/35 text-white [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:hover:border-white/60"
            >
              <a href="#contacto">Auditoría Gratuita</a>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#filosofia"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40 [@media(hover:hover)]:hover:text-white/70 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6, ease: BIO_EASE }}
        aria-label="Desplazarse hacia abajo"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  )
}
