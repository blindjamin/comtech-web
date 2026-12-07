import { MotionConfig, motion } from 'motion/react'
import { ArrowRight, Check, CheckCircle } from '@phosphor-icons/react'
import { ENGAGEMENT_MODELS } from '../data/site'
import { BlurReveal } from './RevioMotion'
import { TwoToneHeading } from './TwoToneHeading'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function EngagementModels() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="modalidades"
        className="bg-white text-[#111113] py-20 md:py-24 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <BlurReveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Cómo colaborar</span>
            </div>
            <TwoToneHeading text="Dos caminos claros según tu desafío." dimLastWords={3} />
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              Construimos software a medida desde cero o adaptamos A.R.C.A. para tu comuna, definiendo el alcance contigo antes de cotizar.
            </p>
          </BlurReveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ENGAGEMENT_MODELS.map((model, idx) => {
              const isFeatured = Boolean(model.featured)
              return (
                <motion.div
                  key={model.id}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -3 }}
                  className={`relative rounded-[32px] p-8 sm:p-10 flex flex-col justify-between overflow-hidden ${
                    isFeatured
                      ? 'bg-[#07070A] text-white border border-[#635BFF]/40 shadow-[0_24px_60px_-24px_rgba(99,91,255,0.45)]'
                      : 'bg-[#F5F5F7] text-[#111113]'
                  }`}
                >
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#635BFF]/20 blur-[80px]"
                    />
                  )}

                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs uppercase tracking-wider ${
                          isFeatured ? 'text-[#A78BFA]' : 'text-[#52525B]'
                        }`}
                      >
                        {model.audience}
                      </span>
                      {model.badge && (
                        <span className="inline-flex items-center rounded-md bg-[#EDE9FE] px-2.5 py-1 text-xs font-medium text-[#5348F5]">
                          {model.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
                      {model.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm sm:text-base leading-relaxed ${
                        isFeatured ? 'text-zinc-300' : 'text-[#52525B]'
                      }`}
                    >
                      {model.description}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {model.points.map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-3 text-sm sm:text-base ${
                            isFeatured ? 'text-zinc-200' : 'text-[#111113]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                              isFeatured
                                ? 'bg-[#635BFF]/25 text-[#A78BFA]'
                                : 'bg-[#635BFF]/12 text-[#635BFF]'
                            }`}
                          >
                            <Check size={12} weight="bold" aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-9 pt-6 border-t border-current/10">
                    <a
                      href={`#contacto?topic=${encodeURIComponent(model.ctaTopic)}`}
                      onClick={(e) => {
                        e.preventDefault()
                        window.dispatchEvent(
                          new CustomEvent('comtech:select-topic', {
                            detail: model.ctaTopic,
                          }),
                        )
                        document
                          .getElementById('contacto')
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                        isFeatured
                          ? 'bg-[#635BFF] hover:bg-[#5348F5] text-white'
                          : 'bg-[#111113] hover:bg-zinc-800 text-white'
                      }`}
                    >
                      <span>{model.ctaLabel}</span>
                      <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Banda CTA menta (motivo Revio) */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 rounded-[22px] bg-[#D1FAE5] px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
          >
            <p className="text-sm sm:text-base font-medium text-[#064E3B]">
              Diseño, código, QA y nube en un solo equipo, con avances visibles cada sprint.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-[#111113] hover:bg-zinc-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>Cotizar proyecto</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
