import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import {
  ArrowRight,
  Buildings,
  Check,
  CheckCircle,
  LockKey,
  Recycle,
  Stack,
} from '@phosphor-icons/react'
import { REVIO_CONTROL_ROWS, REVIO_PIPELINE_STATES } from '../data/site'
import { BlurReveal } from './RevioMotion'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

const ROW_ICONS: Record<string, React.ReactNode> = {
  retiro: <Recycle size={18} weight="bold" aria-hidden="true" />,
  panel: <Buildings size={18} weight="bold" aria-hidden="true" />,
  marketplace: <Stack size={18} weight="bold" aria-hidden="true" />,
  auditoria: <LockKey size={18} weight="bold" aria-hidden="true" />,
}

export function CoreFeaturesRevio() {
  const [activeRow, setActiveRow] = useState(0)
  const [paused, setPaused] = useState(false)
  const [pipelineIndex, setPipelineIndex] = useState(0)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveRow((prev) => (prev + 1) % REVIO_CONTROL_ROWS.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPipelineIndex((prev) => (prev + 1) % REVIO_PIPELINE_STATES.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  const currentPipeline = REVIO_PIPELINE_STATES[pipelineIndex]

  return (
    <MotionConfig reducedMotion="user">
      <section id="capacidades" className="bg-white text-[#111113] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <BlurReveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Capacidades Clave</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Control total desde el código hasta la nube.
            </h2>
          </BlurReveal>

          {/* Exact Revio 2-giant-visual-stage layout */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Stage Card: Floating Interactive Control List */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="rounded-[32px] bg-[#F5F5F7] p-7 sm:p-10 flex flex-col justify-between min-h-[480px]"
            >
              {/* Centered crisp white UI card */}
              <div className="my-auto mx-auto w-full max-w-[380px] rounded-2xl bg-white p-3.5 shadow-[0_20px_50px_-24px_rgba(17,17,19,0.12)] border border-zinc-200/60">
                <div className="space-y-1.5">
                  {REVIO_CONTROL_ROWS.map((row, index) => {
                    const isActive = index === activeRow
                    return (
                      <button
                        key={row.id}
                        type="button"
                        onClick={() => {
                          setPaused(true)
                          setActiveRow(index)
                        }}
                        className="relative w-full text-left rounded-xl px-3.5 py-3 flex items-center justify-between gap-3 transition-colors"
                      >
                        {isActive && (
                          <motion.div
                            layoutId="revioControlRow"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-xl bg-[#F8F7FF] border border-[#635BFF]/45"
                          />
                        )}
                        <div className="relative flex items-center gap-3.5 min-w-0">
                          <span
                            className={`h-9 w-9 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
                              isActive
                                ? 'bg-[#EDE9FE] text-[#635BFF]'
                                : 'bg-zinc-100 text-[#71717A]'
                            }`}
                          >
                            {ROW_ICONS[row.id]}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-medium truncate ${
                                isActive ? 'text-[#111113]' : 'text-[#52525B]'
                              }`}
                            >
                              {row.title}
                            </p>
                            <p className="text-xs text-[#71717A] truncate">
                              {row.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          size={14}
                          weight="bold"
                          aria-hidden="true"
                          className={`relative shrink-0 transition-opacity ${
                            isActive ? 'text-[#635BFF] opacity-100' : 'opacity-0'
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#111113]">
                  Módulos pensados para operar
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#52525B] leading-relaxed">
                  Flujos claros para ciudadanos, funcionarios y administradores con trazabilidad en cada acción.
                </p>
              </div>
            </motion.div>

            {/* Right Stage Card: Animated Verification Pulse Pill */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="rounded-[32px] bg-[#F5F5F7] p-7 sm:p-10 flex flex-col justify-between min-h-[480px] overflow-hidden"
            >
              {/* Centered animated status stage */}
              <div className="relative my-auto h-[270px] flex items-center justify-center">
                {/* Soft expanding lavender ripple rings */}
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [0.9, 1.35], opacity: [0.45, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute h-36 w-56 rounded-full border border-[#635BFF]/25"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [0.95, 1.6], opacity: [0.3, 0] }}
                  transition={{ duration: 2.8, delay: 1.1, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute h-36 w-56 rounded-full border border-[#635BFF]/20"
                />

                <div className="relative flex flex-col items-center gap-3">
                  <div className="rounded-full bg-white px-5 py-3 shadow-[0_18px_45px_-15px_rgba(99,91,255,0.28)] border border-zinc-200/70">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentPipeline.id}
                        initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                        transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                        className="flex items-center gap-3"
                      >
                        <span className="h-7 w-7 rounded-full bg-[#EDE9FE] text-[#635BFF] flex items-center justify-center shrink-0">
                          <Check size={14} weight="bold" aria-hidden="true" />
                        </span>
                        <span className="text-base font-semibold tracking-[-0.01em] text-[#111113] whitespace-nowrap">
                          {currentPipeline.label}
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentPipeline.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-mono text-xs text-[#52525B] text-center"
                    >
                      {currentPipeline.detail}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#111113]">
                  Entregas verificadas en nube
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#52525B] leading-relaxed">
                  Pruebas automatizadas, revisiones por Pull Request y contenedores listos para escalar en Google Cloud.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
