import { MotionConfig, motion } from 'motion/react'
import {
  Browsers,
  CheckCircle,
  CloudCheck,
  Code,
  Palette,
} from '@phosphor-icons/react'
import { SERVICES, type ServiceItem } from '../data/site'

const easeOutExpo = [0.22, 1, 0.36, 1] as const

function ServiceIconChip({ tone }: { tone: ServiceItem['tone'] }) {
  const styles: Record<ServiceItem['tone'], { bg: string; icon: React.ReactNode }> = {
    violet: {
      bg: 'bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] text-white',
      icon: <Browsers size={22} weight="duotone" aria-hidden="true" />,
    },
    indigo: {
      bg: 'bg-[#EDE9FE] text-[#635BFF]',
      icon: <Code size={22} weight="duotone" aria-hidden="true" />,
    },
    coral: {
      bg: 'bg-[#FFE8E5] text-[#FF5A4E]',
      icon: <Palette size={22} weight="duotone" aria-hidden="true" />,
    },
    mint: {
      bg: 'bg-[#D1FAE5] text-[#059669]',
      icon: <CloudCheck size={22} weight="duotone" aria-hidden="true" />,
    },
  }

  const current = styles[tone]

  return (
    <div
      className={`h-11 w-11 rounded-xl flex items-center justify-center shadow-xs ${current.bg}`}
    >
      {current.icon}
    </div>
  )
}

export function ServicesBento() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="servicios" className="bg-white text-[#111113] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Capacidades de Ingeniería</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Todo lo necesario para llevar una idea a software real.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              Combinamos diseño de producto, arquitectura full-stack y buenas prácticas de seguridad para entregar plataformas mantenibles desde el primer sprint.
            </p>
          </motion.div>

          {/* Asymmetric Bento Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
            {SERVICES.map((service, idx) => {
              const colSpan =
                service.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: easeOutExpo,
                  }}
                  whileHover={{ y: -3 }}
                  className={`${colSpan} rounded-3xl bg-[#F5F5F7] border border-zinc-200/80 p-7 sm:p-8 flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_16px_40px_-20px_rgba(17,17,19,0.12)]`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <ServiceIconChip tone={service.tone} />
                      <span className="font-mono text-xs text-[#52525B] bg-white px-2.5 py-1 rounded-md border border-zinc-200/80">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#111113]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Subtle micro-deliverables row */}
                  <div className="mt-7 pt-5 border-t border-zinc-200/70 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-[#111113] border border-zinc-200/70"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
