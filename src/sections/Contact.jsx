import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Send, CheckCircle } from 'lucide-react'
import { Section } from '@/components/Section'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { SERVICES } from '@/data/services'
import { SITE } from '@/constants/site'
import { fadeUp, fadeLeft, fadeRight, stagger, VIEWPORT } from '@/lib/motion'

export function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    nombre: '', email: '', telefono: '', servicio: '', mensaje: '', _honey: '',
  })

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  function handleSubmit(e) {
    e.preventDefault()
    if (form._honey) return
    setSent(true)
  }

  return (
    <Section id="contacto" className="bg-background">
      <div className="container-section">

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24">

          {/* Info column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={stagger(0.1)}
          >
            <motion.div variants={fadeUp} className="mb-4">
              <Badge variant="primary">Contacto</Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-semibold text-foreground mb-6 leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', letterSpacing: '-0.025em' }}
            >
              Hablemos sobre<br />tu espacio.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-12">
              Una conversación de 15 minutos es suficiente para saber si tu proyecto es candidato para la transformación bio-integral. Sin compromiso.
            </motion.p>

            <motion.ul variants={stagger(0.08)} className="space-y-5" role="list">
              {[
                { Icon: MapPin, label: 'Ubicación', value: SITE.location },
                { Icon: Mail,   label: 'Email',     value: SITE.email,   href: `mailto:${SITE.email}` },
                { Icon: Phone,  label: 'Teléfono',  value: SITE.phone,   href: `tel:${SITE.phone}` },
              ].map(({ Icon, label, value, href }) => (
                <motion.li key={label} variants={fadeUp} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0 border border-border/60">
                    <Icon size={16} className="text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-medium text-foreground [@media(hover:hover)]:hover:text-primary transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{value}</p>
                    )}
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={fadeRight}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="card-warm flex flex-col items-center justify-center text-center py-16 h-full"
              >
                <CheckCircle size={48} className="text-primary mb-6" aria-hidden="true" />
                <h3 className="text-2xl font-semibold text-foreground mb-3">Mensaje enviado</h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs">
                  Gracias por escribirnos. Un miembro del equipo Synapsis te contactará dentro de las próximas 24 horas.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="card-warm space-y-5"
                noValidate
                aria-label="Formulario de contacto Synapsis Studio"
              >
                {/* Honeypot — hidden from real users */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  className="sr-only"
                  aria-hidden="true"
                  value={form._honey}
                  onChange={set('_honey')}
                  autoComplete="off"
                />

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-nombre">Nombre completo *</Label>
                    <Input
                      id="contact-nombre"
                      required
                      placeholder="Valentina García"
                      value={form.nombre}
                      onChange={set('nombre')}
                      autoComplete="name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email *</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="hola@empresa.com"
                      value={form.email}
                      onChange={set('email')}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-telefono">Teléfono</Label>
                    <Input
                      id="contact-telefono"
                      type="tel"
                      placeholder="+54 11 ..."
                      value={form.telefono}
                      onChange={set('telefono')}
                      autoComplete="tel"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-servicio">Servicio de interés</Label>
                    <select
                      id="contact-servicio"
                      value={form.servicio}
                      onChange={set('servicio')}
                      className="flex h-12 w-full rounded-lg border border-border bg-background px-4 text-base text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary"
                    >
                      <option value="">Seleccionar...</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-mensaje">Cuéntanos sobre tu espacio *</Label>
                  <Textarea
                    id="contact-mensaje"
                    required
                    rows={5}
                    placeholder="Tipo de espacio, superficie aproximada, objetivos principales, urgencia..."
                    value={form.mensaje}
                    onChange={set('mensaje')}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full mt-2">
                  Enviar mensaje <Send size={15} aria-hidden="true" />
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  Respondemos en menos de 24 horas. Tu información es confidencial.
                </p>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </Section>
  )
}
