import { MotionConfig, motion } from 'motion/react'
import { CheckCircle } from '@phosphor-icons/react'
import { PROCESS_STEPS, TECH_STACK } from '../data/site'
import { BlurReveal } from './RevioMotion'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ProcessSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="proceso"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <BlurReveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Cómo trabajamos</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Ingeniería iterativa, sin cajas negras.
            </h2>
          </BlurReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.07,
                  ease: EASE_OUT_EXPO,
                }}
                className="rounded-[24px] bg-[#F5F5F7] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#635BFF] tabular-nums shadow-2xs">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-[#111113]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pure CSS Tech Stack Marquee */}
          <div className="mt-16 pt-10 border-t border-zinc-100">
            <p className="text-center font-mono text-xs uppercase tracking-[0.16em] text-[#52525B]">
              Stack principal con el que construimos
            </p>
            <div
              className="mt-6 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
              aria-label="Tecnologías utilizadas por COMTech"
            >
              <div className="animate-marquee gap-4">
                {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
                  <span
                    key={`${tech}-${index}`}
                    className="inline-flex items-center rounded-xl bg-[#F5F5F7] px-4 py-2.5 font-mono text-xs sm:text-sm font-medium text-[#111113] whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
