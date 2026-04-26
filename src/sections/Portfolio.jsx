import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { PORTFOLIO } from '@/data/portfolio'
import { fadeUp, stagger, VIEWPORT, BIO_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Portfolio() {
  return (
    <Section id="proyectos" className="bg-background">
      <div className="container-section">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.1)}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20"
        >
          <div>
            <motion.div variants={fadeUp} className="mb-4">
              <Badge variant="primary">Proyectos</Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-semibold text-foreground leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.025em' }}
            >
              Hábitats que<br />transformamos.
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed max-w-xs text-sm md:text-base md:text-right">
            Residencial · Comercial · Salud & Bienestar. Cada proyecto, un ecosistema diseñado para sus ocupantes.
          </motion.p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger(0.07)}
          className="grid grid-cols-1 md:grid-cols-3 auto-rows-[260px] gap-4 md:gap-5"
        >
          {PORTFOLIO.map((project, i) => {
            const isFeatured = project.featured
            const isSecondRow = i >= 3

            return (
              <motion.article
                key={project.id}
                variants={{
                  hidden:  { opacity: 0, y: 20, scale: 0.97 },
                  visible: { opacity: 1, y: 0,  scale: 1,   transition: { duration: 0.7, ease: BIO_EASE } },
                }}
                className={cn(
                  'relative group rounded-2xl overflow-hidden cursor-pointer',
                  'border-warm shadow-warm',
                  isFeatured && 'md:col-span-2 md:row-span-2',
                )}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-bio [@media(hover:hover)]:group-hover:scale-105 will-change-motion"
                  loading="lazy"
                  width="800"
                  height="600"
                  style={{ aspectRatio: isFeatured ? '16/9' : '4/3' }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(16,14%,8%)/75%] via-transparent to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 ease-bio [@media(hover:hover)]:group-hover:bg-primary/10" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-medium tracking-wider uppercase text-white/60 bg-white/10 rounded px-2 py-0.5 backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-white font-semibold text-base md:text-lg leading-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="text-white/60 text-xs">
                        {project.category} · {project.area} · {project.year}
                      </p>
                    </div>
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center text-white opacity-0 translate-y-2 transition-all duration-300 ease-bio [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>

      </div>
    </Section>
  )
}
