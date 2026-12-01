import { useState } from 'react'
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
import { ARCA_CASE } from '../data/site'

const easeOutExpo = [0.22, 1, 0.36, 1] as const

const MODULE_ICONS: Record<string, React.ReactNode> = {
  retiros: <Recycle size={20} weight="duotone" aria-hidden="true" />,
  panel: <Buildings size={20} weight="duotone" aria-hidden="true" />,
  marketplace: <Stack size={20} weight="duotone" aria-hidden="true" />,
  seguridad: <LockKey size={20} weight="duotone" aria-hidden="true" />,
}

export function CaseStudyArca() {
  const [activeId, setActiveId] = useState(ARCA_CASE.modules[0].id)
  const activeModule =
    ARCA_CASE.modules.find((m) => m.id === activeId) ?? ARCA_CASE.modules[0]

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="caso-arca"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>{ARCA_CASE.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              {ARCA_CASE.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              {ARCA_CASE.subtitle}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[#635BFF]">
              {ARCA_CASE.client}
            </p>
          </motion.div>

          {/* Interactive Revio-style 2-column switcher + floating black card */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive module list with layoutId highlight */}
            <div
              role="tablist"
              aria-label="Módulos de A.R.C.A."
              className="lg:col-span-5 flex flex-col gap-2.5"
            >
              {ARCA_CASE.modules.map((mod) => {
                const isSelected = mod.id === activeId
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(mod.id)}
                    className={`relative text-left rounded-2xl p-5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] ${
                      isSelected
                        ? 'text-[#111113]'
                        : 'text-[#52525B] hover:text-[#111113] hover:bg-[#F5F5F7]/70'
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="arcaActiveModule"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-2xl bg-[#F5F5F7] border border-[#635BFF]/30 shadow-xs"
                      />
                    )}
                    <div className="relative flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 h-9 w-9 shrink-0 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#635BFF] text-white'
                            : 'bg-zinc-200/70 text-[#52525B]'
                        }`}
                      >
                        {MODULE_ICONS[mod.id]}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-base tracking-[-0.01em]">
                            {mod.title}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#52525B] line-clamp-2">
                          {mod.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right: Light skeleton backdrop + floating #000000 black card */}
            <div className="lg:col-span-7 relative rounded-3xl bg-[#F5F5F7] border border-zinc-200/80 p-5 sm:p-8 overflow-hidden">
              {/* Decorative subtle background UI skeleton bars (Revio motif) */}
              <div
                aria-hidden="true"
                className="hidden sm:grid grid-cols-3 gap-3 mb-5 opacity-60"
              >
                <div className="rounded-xl bg-white p-3 border border-zinc-200/70">
                  <div className="h-2 w-12 rounded bg-zinc-200" />
                  <div className="mt-2 h-3 w-20 rounded bg-zinc-300" />
                </div>
                <div className="rounded-xl bg-white p-3 border border-zinc-200/70">
                  <div className="h-2 w-14 rounded bg-zinc-200" />
                  <div className="mt-2 h-3 w-16 rounded bg-[#EDE9FE]" />
                </div>
                <div className="rounded-xl bg-white p-3 border border-zinc-200/70">
                  <div className="h-2 w-10 rounded bg-zinc-200" />
                  <div className="mt-2 h-3 w-24 rounded bg-[#D1FAE5]" />
                </div>
              </div>

              {/* Bold Floating Black Card */}
              <div className="rounded-2xl bg-black text-white p-6 sm:p-8 border border-white/10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: easeOutExpo }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-[#FF5A4E] text-white flex items-center justify-center shrink-0">
                          {MODULE_ICONS[activeModule.id]}
                        </div>
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                            {activeModule.shortLabel}
                          </span>
                          <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white">
                            {activeModule.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex items-center rounded-md bg-[#D1FAE5] px-2.5 py-1 text-xs font-medium text-[#059669]">
                        {activeModule.badge}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {activeModule.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {activeModule.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-200"
                        >
                          <span className="mt-0.5 h-5 w-5 rounded-full bg-[#635BFF]/20 text-[#A78BFA] flex items-center justify-center shrink-0">
                            <Check size={12} weight="bold" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {activeModule.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white/8 border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] hover:text-white transition-colors"
                      >
                        <span>Solicitar demo</span>
                        <ArrowRight size={15} weight="bold" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Verified 4-metric readout strip */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ARCA_CASE.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-white border border-zinc-200/80 p-3.5"
                  >
                    <p className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#111113] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#52525B] leading-snug">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
