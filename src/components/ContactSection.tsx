import { useEffect, useState, type FormEvent } from 'react'
import { MotionConfig, motion } from 'motion/react'
import {
  CheckCircle,
  EnvelopeSimple,
  MapPin,
  PaperPlaneTilt,
  WhatsappLogo,
} from '@phosphor-icons/react'
import {
  CONTACT_TOPICS,
  SITE_CONFIG,
  type ContactTopic,
} from '../data/site'

const easeOutExpo = [0.22, 1, 0.36, 1] as const

export function ContactSection() {
  const [topic, setTopic] = useState<ContactTopic>(CONTACT_TOPICS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<ContactTopic>
      if (custom.detail && CONTACT_TOPICS.includes(custom.detail)) {
        setTopic(custom.detail)
        setSubmitted(false)
      }
    }
    window.addEventListener('comtech:select-topic', handler)
    return () => window.removeEventListener('comtech:select-topic', handler)
  }, [])

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[COMTech Web] ${topic} — ${name || 'Consulta'}`)
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\nOrganización / Comuna: ${organization || 'No indicada'}\nInterés: ${topic}\n\nMensaje:\n${message}`,
    )
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`
  }

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hola equipo COMTech, soy ${name}${organization ? ` de ${organization}` : ''}. Me interesa conversar sobre: ${topic}.\n\n${message}`,
    )
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Por favor completa tu nombre, correo y un breve detalle de tu proyecto.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.')
      return
    }

    if (SITE_CONFIG.contactEndpoint) {
      setSubmitting(true)
      try {
        const res = await fetch(SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic,
            name: name.trim(),
            email: email.trim(),
            organization: organization.trim(),
            message: message.trim(),
          }),
        })
        if (!res.ok) {
          throw new Error('Error al enviar')
        }
        setSubmitted(true)
      } catch {
        setError('No pudimos enviar automáticamente ahora. Usa el botón de correo o WhatsApp directo.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    setSubmitted(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contacto"
        className="relative bg-black text-white py-20 md:py-28 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-1/4 h-[340px] w-[520px] rounded-full bg-[#635BFF]/16 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: CTA & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#A78BFA]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Contacto directo</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-white">
              Conversemos sobre tu próximo proyecto.
            </h2>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">
              Cuéntanos qué necesitas resolver — ya sea una demo de A.R.C.A. para tu municipalidad o un desarrollo a medida para tu empresa.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-4 rounded-2xl bg-[#0C0C10] border border-white/10 hover:border-white/25 p-4 transition-colors"
              >
                <span className="h-10 w-10 rounded-xl bg-[#635BFF]/20 text-[#A78BFA] flex items-center justify-center shrink-0">
                  <EnvelopeSimple size={20} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Correo directo
                  </span>
                  <span className="text-sm font-medium text-white">
                    {SITE_CONFIG.email}
                  </span>
                </div>
              </a>

              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[#0C0C10] border border-white/10 hover:border-white/25 p-4 transition-colors"
              >
                <span className="h-10 w-10 rounded-xl bg-[#10B981]/15 text-[#34D399] flex items-center justify-center shrink-0">
                  <WhatsappLogo size={20} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500">
                    WhatsApp
                  </span>
                  <span className="text-sm font-medium text-white tabular-nums">
                    {SITE_CONFIG.whatsappDisplay}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-[#0C0C10] border border-white/10 p-4">
                <span className="h-10 w-10 rounded-xl bg-white/8 text-zinc-300 flex items-center justify-center shrink-0">
                  <MapPin size={20} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Ubicación
                  </span>
                  <span className="text-sm font-medium text-white">
                    {SITE_CONFIG.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-zinc-500">
              {SITE_CONFIG.responseSla}. Los canales de correo y WhatsApp están configurados como placeholders editables en <code className="text-zinc-300">src/data/site.ts</code>.
            </p>
          </motion.div>

          {/* Right: Interactive Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
            className="lg:col-span-7 rounded-3xl bg-[#0C0C10] border border-white/12 p-6 sm:p-9"
          >
            {submitted ? (
              <div className="py-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-medium text-[#059669]">
                  <CheckCircle size={15} weight="fill" aria-hidden="true" />
                  <span>Consulta preparada</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-white">
                  ¡Listo, {name}! Elige por dónde enviarnos tu mensaje
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {SITE_CONFIG.contactEndpoint
                    ? 'Recibimos tus datos correctamente. También puedes abrir un canal directo si lo prefieres:'
                    : 'Preparamos tu consulta con el asunto y detalle listos para enviar por WhatsApp o correo electrónico:'}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] hover:bg-[#059669] px-5 py-3 text-sm font-medium text-black transition-colors"
                  >
                    <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] hover:bg-[#5348F5] px-5 py-3 text-sm font-medium text-white transition-colors"
                  >
                    <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                    <span>Abrir en correo</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center rounded-lg border border-white/15 px-4 py-3 text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    Editar mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    ¿Qué te interesa conversar?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_TOPICS.map((item) => {
                      const active = topic === item
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                            active
                              ? 'bg-[#635BFF] border-[#635BFF] text-white'
                              : 'bg-white/5 border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Nombre *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre completo"
                      className="w-full rounded-xl bg-black/60 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#635BFF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@organizacion.cl"
                      className="w-full rounded-xl bg-black/60 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#635BFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Empresa o Municipalidad (opcional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Ej. Municipalidad de... / Nombre de empresa"
                    className="w-full rounded-xl bg-black/60 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#635BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Cuéntanos brevemente qué necesitas *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ej. Queremos evaluar A.R.C.A. para nuestra comuna / Necesitamos desarrollar una plataforma web a medida..."
                    className="w-full rounded-xl bg-black/60 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#635BFF] focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-[#FF5A4E]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] hover:bg-[#5348F5] disabled:opacity-60 px-6 py-3.5 text-sm font-medium text-white transition-colors"
                  >
                    <span>{submitting ? 'Enviando...' : 'Preparar envío'}</span>
                    <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-zinc-500">
                    Podrás enviarlo por WhatsApp o correo en un clic.
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
