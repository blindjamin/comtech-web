import { MotionConfig, motion } from 'motion/react'
import {
  Browsers,
  CheckCircle,
  CloudCheck,
  Code,
  Palette,
} from '@phosphor-icons/react'
import { SERVICES, type ServiceItem } from '../data/site'
import { BlurReveal } from './RevioMotion'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

function RevioIconChip({ tone }: { tone: ServiceItem['tone'] }) {
  const styles: Record<ServiceItem['tone'], { cls: string; icon: React.ReactNode }> = {
    mint: {
      cls: 'squircle-mint text-white',
      icon: <Browsers size={22} weight="fill" aria-hidden="true" />,
    },
    indigo: {
      cls: 'squircle-lilac text-[#635BFF]',
      icon: <Code size={22} weight="bold" aria-hidden="true" />,
    },
    coral: {
      cls: 'squircle-coral text-white',
      icon: <Palette size={22} weight="fill" aria-hidden="true" />,
    },
    violet: {
      cls: 'squircle-violet text-white',
      icon: <CloudCheck size={22} weight="fill" aria-hidden="true" />,
    },
  }

  const current = styles[tone]

  return (
    <div
      className={`h-11 w-11 rounded-xl flex items-center justify-center ${current.cls}`}
    >
      {current.icon}
    </div>
  )
}

export function ServicesBento() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="servicios" className="bg-white text-[#111113] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <BlurReveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Servicios</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Ingeniería pensada para operar en el mundo real.
            </h2>
          </BlurReveal>

          {/* Revio-style borderless soft #F5F5F7 bento grid + real ARCA mobile preview tile */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Left 4 capability cards in 2x2 */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SERVICES.map((service, idx) => (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -4 }}
                  className="rounded-[28px] bg-[#F5F5F7] p-7 sm:p-8 flex flex-col justify-between min-h-[216px] transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(17,17,19,0.16)]"
                >
                  <RevioIconChip tone={service.tone} />
                  <div className="mt-8">
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#111113]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Right tall visual feature tile showcasing real A.R.C.A. PWA screen */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="md:col-span-4 rounded-[28px] bg-[#F5F5F7] p-7 pb-0 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#635BFF]">
                  A.R.C.A. PWA
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#111113]">
                  Experiencia móvil directa
                </h3>
                <p className="mt-1.5 text-sm text-[#52525B]">
                  Flujo ciudadano simple desde el teléfono.
                </p>
              </div>

              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="mt-7 mx-auto w-[210px] rounded-t-[26px] bg-[#111113] p-2 pb-0 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)]"
              >
                <div className="rounded-t-[20px] overflow-hidden bg-white">
                  <img
                    src="/arca/app-solicitud.jpg"
                    alt="Pantalla móvil de nueva solicitud en A.R.C.A."
                    loading="lazy"
                    className="w-full h-[270px] object-cover object-top"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
