import { MotionConfig, motion } from 'motion/react'
import { ArrowRight, CheckCircle, ChartLineUp } from '@phosphor-icons/react'
import { SITE_CONFIG } from '../data/site'
import { BrandMark } from './BrandMark'

const easeOutExpo = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative min-h-[100dvh] bg-black text-white pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden flex items-center">
        {/* Subtle top radial violet atmosphere inspired by Revio */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[#635BFF]/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-pixel-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
        />

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          {/* Dual lilac-check eyebrow pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-zinc-300 mb-7"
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

          {/* Main Display Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.035em] leading-[1.04] text-white">
              Diseñamos y construimos software que llega a producción.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 leading-relaxed">
              Somos <strong className="font-medium text-white">COMTech</strong>. Desarrollamos plataformas web y software a medida para organizaciones, e implementamos{' '}
              <strong className="font-medium text-white">A.R.C.A.</strong> para modernizar la gestión municipal.
            </p>
          </motion.div>

          {/* Primary + Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: easeOutExpo }}
            className="mt-9 flex flex-wrap items-center justify-center gap-5"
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
              className="inline-flex items-center gap-2 px-3 py-3 text-sm sm:text-base font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <span>Conocer A.R.C.A.</span>
            </a>
          </motion.div>

          {/* Revio-inspired asymmetric dual showcase */}
          <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            {/* Left: Brushed dark metallic engineering artifact card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: easeOutExpo }}
              whileHover={{ y: -4 }}
              className="lg:col-span-7 relative rounded-2xl surface-brushed-dark border border-white/12 p-7 sm:p-9 overflow-hidden shadow-2xl"
            >
              {/* Subtle curved architectural hairline SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 240"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <path
                  d="M-20 210 C 120 175, 220 110, 440 25"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                />
                <path
                  d="M40 245 C 180 190, 290 120, 440 65"
                  stroke="rgba(99,91,255,0.35)"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-2.5 py-1">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span className="font-mono text-[11px] tracking-wider uppercase text-zinc-300">
                    Delivery Core
                  </span>
                </div>
                <BrandMark theme="dark" size="sm" />
              </div>

              <div className="relative mt-10 sm:mt-14">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-400">
                  Producto destacado en operación
                </p>
                <p className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                  A.R.C.A. · Ilustre Municipalidad de Santo Domingo
                </p>
                <p className="mt-2 font-mono text-xs sm:text-sm text-zinc-400 tabular-nums tracking-wide">
                  REACT 19 &nbsp;·&nbsp; NESTJS &nbsp;·&nbsp; MYSQL &nbsp;·&nbsp; GOOGLE CLOUD
                </p>
              </div>

              <div className="relative mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <span className="block font-mono uppercase tracking-wider text-zinc-500">
                    Metodología
                  </span>
                  <span className="text-zinc-200 font-medium">Scrum · Peer Review</span>
                </div>
                <div>
                  <span className="block font-mono uppercase tracking-wider text-zinc-500">
                    Cobertura verificada
                  </span>
                  <span className="text-zinc-200 font-medium tabular-nums">672 tests backend</span>
                </div>
                <div>
                  <span className="block font-mono uppercase tracking-wider text-zinc-500">
                    Superficie API
                  </span>
                  <span className="text-zinc-200 font-medium tabular-nums">76 endpoints REST</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Crisp white floating stat widget with lavender header */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: easeOutExpo }}
              whileHover={{ y: -4 }}
              className="lg:col-span-5 rounded-2xl bg-white text-[#111113] overflow-hidden shadow-[0_24px_60px_-15px_rgba(99,91,255,0.28)] border border-white/20"
            >
              {/* Soft lavender top band */}
              <div className="bg-gradient-to-r from-[#F3F0FF] via-[#EDE9FE] to-[#F8F7FF] px-6 py-4 flex items-center justify-between border-b border-[#E5E0FF]">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-white shadow-sm border border-[#DDD6FE] flex items-center justify-center">
                    <BrandMark theme="light" size="sm" showWordmark={false} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-[-0.01em] text-[#111113]">
                      COMTech Studio
                    </p>
                    <p className="text-xs text-[#52525B]">Métricas verificadas</p>
                  </div>
                </div>
                <ChartLineUp size={18} weight="bold" className="text-[#635BFF]" aria-hidden="true" />
              </div>

              {/* White bottom stat area */}
              <div className="px-6 py-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#52525B]">Integración continua</p>
                    <div className="mt-1 flex items-center gap-2.5">
                      <span className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111113] tabular-nums">
                        114+ PRs
                      </span>
                      <span className="inline-flex items-center rounded-md bg-[#D1FAE5] px-2 py-0.5 text-xs font-medium text-[#059669] tabular-nums">
                        En producción
                      </span>
                    </div>
                  </div>

                  {/* Animated minimal sparkline SVG */}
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
                      transition={{ duration: 1.1, delay: 0.45, ease: easeOutExpo }}
                    />
                  </svg>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-[#52525B] tabular-nums">
                  <span>22 entidades TypeORM</span>
                  <span className="font-mono text-[#635BFF] font-medium">Cloud Ready</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
