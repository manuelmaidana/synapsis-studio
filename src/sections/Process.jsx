import { motion } from 'framer-motion'
import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { PROCESS_STEPS } from '@/data/process'
import { fadeUp, fadeLeft, stagger, VIEWPORT } from '@/lib/motion'

const PROCESS_IMAGE = 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=900&auto=format&fit=crop&q=85'

export function Process() {
  return (
    <Section id="proceso" className="bg-secondary/30">
      <div className="container-section">

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-16 lg:gap-24 items-start">

          {/* Accordion side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeUp} className="mb-4">
              <Badge variant="primary">Metodología</Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-semibold text-foreground mb-6 leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.025em' }}
            >
              Proceso riguroso.<br />Resultados medibles.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-12">
              Cada proyecto sigue cinco fases diseñadas para minimizar la fricción, maximizar el resultado y mantener al cliente informado en todo momento.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Accordion type="single" collapsible defaultValue="step-0">
                {PROCESS_STEPS.map((step, i) => (
                  <AccordionItem key={step.number} value={`step-${i}`}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-medium tracking-[0.15em] text-muted-foreground w-6 shrink-0">
                          {step.number}
                        </span>
                        <span className="text-base font-medium text-foreground">{step.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-10">{step.body}</div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </motion.div>

          {/* Sticky image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={fadeLeft}
            className="lg:sticky lg:top-32 self-start"
          >
            <div className="rounded-2xl overflow-hidden shadow-warm-lg border-warm" style={{ aspectRatio: '3/4' }}>
              <img
                src={PROCESS_IMAGE}
                alt="Proceso de diseño y planificación de un espacio bio-integral en Synapsis Studio"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                width="900"
                height="1200"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center tracking-wide">
              Cada decisión con fundamento. Cada espacio, un sistema.
            </p>
          </motion.div>

        </div>
      </div>
    </Section>
  )
}
