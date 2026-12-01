import { useRef } from 'react'
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, CheckCircle, ChartLineUp } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/site'
import { BrandMark } from './BrandMark'
import { TiltCard } from './RevioMotion'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const showcaseRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  })

  const leftCardY = useTransform(scrollYProgress, [0, 1], [10, -18])
  const rightCardY = useTransform(scrollYProgress, [0, 1], [22, -32])

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative min-h-[100dvh] bg-black text-white pt-28 pb-24 md:pt-36 md:pb-32 overflow-hidden flex items-center">
        <div className="relative max-w-7xl mx-auto px-6 w-full">
          {/* Dual lilac-check eyebrow pills (Revio exact motif) */}
          <motion.div
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-sm text-zinc-300 mb-7"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle size={16} weight="fill" className="text-[#A78BFA]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroBadgeLeft}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle size={16} weight="fill" className="text-[#A78BFA]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroBadgeRight}</span>
            </span>
          </motion.div>

          {/* Main Display Copy with Revio blur-to-sharp entrance */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.035em] leading-[1.03] text-white">
              Software que llega a producción.
            </h1>
            <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 leading-relaxed">
              Creamos plataformas web a medida para empresas e implementamos{' '}
              <strong className="font-medium text-white">A.R.C.A.</strong> para modernizar municipalidades.
            </p>
          </motion.div>

          {/* Primary + Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center justify-center gap-5"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#635BFF] hover:bg-[#5348F5] px-6 py-3.5 text-sm sm:text-base font-medium text-white shadow-[0_0_32px_-8px_rgba(99,91,255,0.65)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Cotizar proyecto</span>
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </a>
            <a
              href="#caso-arca"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm sm:text-base font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <span>Explorar A.R.C.A.</span>
            </a>
          </motion.div>

          {/* Revio-inspired asymmetric 2-piece showcase */}
          <div
            ref={showcaseRef}
            className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-5xl mx-auto"
          >
            {/* Left: Tactile 3D Brushed Obsidian Card featuring real A.R.C.A. logo */}
            <motion.div
              style={{ y: leftCardY }}
              initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <TiltCard className="rounded-[24px] surface-revio-card border border-white/12 p-7 sm:p-9 overflow-hidden shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
                {/* Subtle curved architectural hairline SVG */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 240"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                >
                  <path
                    d="M-30 220 C 120 185, 230 115, 450 20"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1"
                  />
                  <path
                    d="M35 245 C 190 190, 300 120, 450 65"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative flex items-center justify-between gap-4">
                  {/* Minimalist metallic chip outline inspired by Revio card */}
                  <div className="h-9 w-12 rounded-lg border border-white/20 bg-white/[0.04] flex items-center justify-center">
                    <div className="h-5 w-7 rounded-sm border border-white/25 grid grid-cols-2 gap-px p-0.5">
                      <span className="border-r border-white/20" />
                      <span />
                    </div>
                  </div>
                  <img
                    src="/arca/arca-logo-dark.svg"
                    alt="Logotipo de A.R.C.A."
                    className="h-6 sm:h-7 w-auto object-contain"
                  />
                </div>

                <div className="relative mt-12 sm:mt-16">
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Ilustre Municipalidad de Santo Domingo
                  </p>
                  <p className="mt-1.5 font-mono text-base sm:text-lg tracking-[0.08em] text-white tabular-nums">
                    REACT 19 · NESTJS · GOOGLE CLOUD
                  </p>
                </div>

                <div className="relative mt-9 flex items-center gap-8 text-xs">
                  <div>
                    <span className="block font-mono uppercase tracking-wider text-zinc-500">
                      TESTS BACKEND
                    </span>
                    <span className="text-zinc-200 font-medium tabular-nums">672 PASSING</span>
                  </div>
                  <div>
                    <span className="block font-mono uppercase tracking-wider text-zinc-500">
                      SUPERFICIE API
                    </span>
                    <span className="text-zinc-200 font-medium tabular-nums">76 REST</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            {/* Right: Crisp Floating White Revio Stat Card */}
            <motion.div
              style={{ y: rightCardY }}
              initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.75, delay: 0.36, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-[22px] bg-white text-[#111113] overflow-hidden shadow-[0_30px_70px_-15px_rgba(99,91,255,0.3)] border border-white/25"
              >
                {/* Soft lavender header band */}
                <div className="bg-gradient-to-r from-[#F3F0FF] via-[#EDE9FE] to-[#F9F8FF] px-6 py-4 flex items-center justify-between border-b border-[#E5E0FF]">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white shadow-xs border border-[#DDD6FE] flex items-center justify-center">
                      <BrandMark theme="light" size="sm" showWordmark={false} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold tracking-[-0.01em] text-[#111113]">
                        COMTech
                      </p>
                      <p className="text-xs text-[#52525B]">Entrega verificada</p>
                    </div>
                  </div>
                  <ChartLineUp size={18} weight="bold" className="text-[#635BFF]" aria-hidden="true" />
                </div>

                {/* White bottom stat area */}
                <div className="px-6 py-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#52525B]">Integración Scrum</p>
                      <div className="mt-1 flex items-center gap-2.5">
                        <span className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111113] tabular-nums">
                          114+ PRs
                        </span>
                        <span className="inline-flex items-center rounded-md bg-[#D1FAE5] px-2 py-0.5 text-xs font-medium text-[#059669] tabular-nums">
                          +100% QA
                        </span>
                      </div>
                    </div>

                    {/* Animated emerald sparkline SVG */}
                    <svg
                      viewBox="0 0 96 36"
                      fill="none"
                      aria-hidden="true"
                      className="w-24 h-9 shrink-0"
                    >
                      <motion.path
                        d="M2 30 C 18 28, 24 22, 38 23 C 52 24, 58 14, 72 12 C 82 10, 88 5, 94 3"
                        stroke="#10B981"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, delay: 0.45, ease: EASE_OUT_EXPO }}
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
