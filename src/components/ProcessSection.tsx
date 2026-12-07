import { useRef } from 'react'
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import { CheckCircle } from '@phosphor-icons/react'
import { PROCESS_STEPS } from '../data/site'
import { BlurReveal } from './RevioMotion'
import { TwoToneHeading } from './TwoToneHeading'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function ProcessSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ['start 85%', 'end 55%'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="proceso"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <BlurReveal className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Cómo trabajamos</span>
            </div>
            <TwoToneHeading text="Ingeniería iterativa, sin cajas negras." dimLastWords={3} />
          </BlurReveal>

          <div ref={gridRef} className="relative mt-14">
          {/* Línea de progreso que se dibuja con el scroll */}
          <div aria-hidden="true" className="hidden lg:block absolute left-0 right-0 -top-6 h-px bg-zinc-200">
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-px origin-left bg-gradient-to-r from-[#635BFF] via-[#8B85FF] to-[#FF5A4E]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                whileHover={{ y: -6 }}
                className="group rounded-[28px] bg-[#F5F5F7] p-7 min-h-[240px] flex flex-col justify-between transition-colors duration-300 hover:bg-[#111113]"
              >
                <div>
                  <span className="block text-5xl font-semibold tracking-[-0.05em] text-[#635BFF] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-8 text-lg font-semibold tracking-[-0.015em] text-[#111113] transition-colors duration-300 group-hover:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525B] leading-relaxed transition-colors duration-300 group-hover:text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
