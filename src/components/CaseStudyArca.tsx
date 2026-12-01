import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, CheckCircle } from '@phosphor-icons/react'
import { ARCA_CASE, ARCA_SCREENS } from '../data/site'
import { BlurReveal } from './RevioMotion'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function CaseStudyArca() {
  const [selectedScreenId, setSelectedScreenId] = useState(ARCA_SCREENS[0].id)
  const activeScreen =
    ARCA_SCREENS.find((s) => s.id === selectedScreenId) ?? ARCA_SCREENS[0]

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="caso-arca"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* PART A: Exact Revio Floating Black Spotlight Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <BlurReveal className="lg:col-span-5">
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
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#635BFF]">
                {ARCA_CASE.client}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contacto"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent('comtech:select-topic', {
                        detail: 'Demo A.R.C.A. (Municipalidad)',
                      }),
                    )
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] hover:bg-[#5348F5] px-5 py-3 text-sm font-medium text-white transition-colors"
                >
                  <span>Solicitar demo municipal</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a
                  href="#arca-pantallas"
                  className="text-sm font-medium text-[#52525B] hover:text-[#111113] transition-colors"
                >
                  Ver pantallas reales
                </a>
              </div>
            </BlurReveal>

            {/* Revio layered white skeleton stage + bold floating black spotlight card */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 relative rounded-[32px] bg-[#F5F5F7] px-6 py-12 sm:px-12 sm:py-16 overflow-hidden flex items-center justify-center"
            >
              {/* 3 layered soft blurred white skeleton cards behind */}
              <div aria-hidden="true" className="w-full max-w-[440px] space-y-3 opacity-80">
                <div className="mx-6 rounded-2xl bg-white p-4 shadow-xs flex items-center gap-3.5 blur-[1px]">
                  <div className="h-9 w-9 rounded-lg bg-zinc-200/80 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-2.5 w-28 rounded bg-zinc-200" />
                    <div className="h-2 w-40 rounded bg-zinc-100" />
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-5 shadow-xs flex items-center gap-4">
                  <div className="h-11 w-11 rounded-xl bg-zinc-200/80 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-36 rounded bg-zinc-200" />
                    <div className="h-2.5 w-48 rounded bg-zinc-100" />
                  </div>
                </div>
                <div className="mx-6 rounded-2xl bg-white p-4 shadow-xs flex items-center gap-3.5 blur-[1px]">
                  <div className="h-9 w-9 rounded-lg bg-zinc-200/80 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-2.5 w-24 rounded bg-zinc-200" />
                    <div className="h-2 w-36 rounded bg-zinc-100" />
                  </div>
                </div>
              </div>

              {/* Bold Floating #000000 Spotlight Card */}
              <motion.a
                href="#arca-pantallas"
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="absolute w-[90%] max-w-[430px] rounded-[22px] bg-black text-white p-4 sm:p-5 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.55)] border border-white/12 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-13 w-13 rounded-2xl bg-[#18291F] border border-white/10 flex items-center justify-center shrink-0 p-2">
                    <img
                      src="/arca/arca-isotipo.svg"
                      alt="Isotipo de A.R.C.A."
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-white truncate">
                      A.R.C.A. Municipal
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-400 tabular-nums truncate">
                      76 endpoints · 672 tests OK
                    </p>
                  </div>
                </div>

                <span className="h-10 w-10 rounded-xl bg-white/10 group-hover:bg-[#635BFF] text-zinc-300 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                </span>
              </motion.a>
            </motion.div>
          </div>

          {/* PART B: Real A.R.C.A. Product Screens Gallery */}
          <div id="arca-pantallas" className="mt-20 pt-14 border-t border-zinc-100">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#635BFF]">
                  Capturas reales del sistema
                </p>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111113]">
                  Explora el panel municipal y la app vecinal
                </h3>
              </div>

              {/* Segmented tab switcher with sliding layoutId pill */}
              <div
                role="tablist"
                aria-label="Pantallas reales de A.R.C.A."
                className="flex flex-wrap gap-1.5 rounded-2xl bg-[#F5F5F7] p-1.5"
              >
                {ARCA_SCREENS.map((screen) => {
                  const isSelected = screen.id === activeScreen.id
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedScreenId(screen.id)}
                      className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                        isSelected
                          ? 'text-white'
                          : 'text-[#52525B] hover:text-[#111113]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="arcaScreenTab"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#111113]"
                        />
                      )}
                      <span className="relative z-10">{screen.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Interactive Screenshot Stage */}
            <div className="mt-8 rounded-[32px] bg-[#F5F5F7] p-5 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                >
                  {activeScreen.kind === 'desktop' ? (
                    <div className="mx-auto max-w-4xl rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(17,17,19,0.22)] border border-zinc-200/80 overflow-hidden">
                      <div className="h-9 bg-zinc-100/90 border-b border-zinc-200/80 px-4 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                          <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                        </div>
                        <span className="rounded-md bg-white px-3 py-0.5 font-mono text-[11px] text-[#52525B] border border-zinc-200/80">
                          arca.santodomingo.cl · {activeScreen.label}
                        </span>
                        <span className="w-10" aria-hidden="true" />
                      </div>
                      <img
                        src={activeScreen.image}
                        alt={`Captura de ${activeScreen.label} en A.R.C.A.`}
                        className="w-full h-auto max-h-[540px] object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="mx-auto max-w-[290px] rounded-[34px] bg-[#111113] p-2.5 shadow-[0_28px_60px_-18px_rgba(17,17,19,0.45)]">
                      <div className="rounded-[26px] overflow-hidden bg-white">
                        <img
                          src={activeScreen.image}
                          alt={`Captura móvil de ${activeScreen.label} en A.R.C.A.`}
                          className="w-full h-auto max-h-[540px] object-cover object-top"
                        />
                      </div>
                    </div>
                  )}

                  <p className="mt-5 text-center text-sm text-[#52525B] max-w-2xl mx-auto">
                    {activeScreen.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Verified metrics strip */}
              <div className="mt-8 pt-6 border-t border-zinc-200/80 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {ARCA_CASE.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-white p-4 text-center"
                  >
                    <p className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111113] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#52525B]">{metric.label}</p>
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
