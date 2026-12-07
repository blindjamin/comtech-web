import { useRef } from 'react'
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, CheckCircle, CloudCheck, IdentificationCard } from '@phosphor-icons/react'
import { SITE_CONFIG, asset } from '../data/site'
import { TiltCard, WordReveal } from './RevioMotion'
import { BrandCube } from './BrandCube'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Coreografía de salida: las piezas se separan y el cubo gira al hacer scroll
  const leftCardX = useTransform(scrollYProgress, [0, 1], [0, -120])
  const leftCardRotate = useTransform(scrollYProgress, [0, 1], [-6, -14])
  const rightCardX = useTransform(scrollYProgress, [0, 1], [0, 120])
  const rightCardRotate = useTransform(scrollYProgress, [0, 1], [5, 13])
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const cubeScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 0.55], [0, -40])

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative min-h-[100dvh] bg-black text-white pt-32 md:pt-40 overflow-hidden"
      >
        {/* Fondo: rejilla tenue + halo violeta */}
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-x-0 bottom-0 h-[75%]"
        />

        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="relative max-w-7xl mx-auto px-6 w-full text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-sm text-zinc-300 mb-7"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle size={16} weight="fill" className="text-[#A5A0FF]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroBadgeLeft}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle size={16} weight="fill" className="text-[#A5A0FF]" aria-hidden="true" />
              <span>{SITE_CONFIG.heroBadgeRight}</span>
            </span>
          </motion.div>

          <h1 className="text-[44px] leading-[1] sm:text-7xl lg:text-[104px] font-semibold tracking-[-0.05em] lg:leading-[0.96]">
            <WordReveal text="Software que llega" className="block text-white" delay={0.05} />
            <WordReveal text="a producción." className="block text-zinc-500" delay={0.3} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT_EXPO }}
            className="mt-7 max-w-2xl mx-auto text-base sm:text-xl text-zinc-400 leading-relaxed"
          >
            Plataformas web a medida para empresas y{' '}
            <strong className="font-medium text-white">A.R.C.A.</strong> para municipalidades que
            quieren modernizarse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, delay: 0.68, ease: EASE_OUT_EXPO }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#635BFF] hover:bg-[#5348F5] px-7 py-4 text-base font-semibold text-white shadow-[0_12px_40px_-10px_rgba(99,91,255,0.9)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Cotizar proyecto</span>
              <ArrowRight
                size={17}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#caso-arca"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/35 bg-white/[0.03] px-7 py-4 text-base font-medium text-zinc-200 hover:text-white transition-colors"
            >
              Explorar A.R.C.A.
            </a>
          </motion.div>
        </motion.div>

        {/* Escenario 3D: tarjeta obsidiana + cubo de marca + tarjeta blanca */}
        <motion.div
          style={{ y: stageY }}
          className="relative mx-auto mt-16 md:mt-20 h-[360px] sm:h-[400px] max-w-6xl px-6"
        >
          {/* Chips flotantes */}
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 1.1, duration: 0.5 },
              scale: { delay: 1.1, duration: 0.5, ease: EASE_OUT_EXPO },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="hidden md:inline-flex absolute left-[4%] top-0 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)]"
          >
            <IdentificationCard size={17} weight="duotone" className="text-[#635BFF]" aria-hidden="true" />
            ClaveÚnica
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { delay: 1.25, duration: 0.5 },
              scale: { delay: 1.25, duration: 0.5, ease: EASE_OUT_EXPO },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
            }}
            className="hidden md:inline-flex absolute right-[4%] -top-4 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-[0_14px_34px_-10px_rgba(0,0,0,0.6)]"
          >
            <CloudCheck size={17} weight="duotone" className="text-[#059669]" aria-hidden="true" />
            Cloud Run Ready
          </motion.span>

          <div className="relative h-full grid grid-cols-1 md:grid-cols-12 items-start">
            {/* Tarjeta obsidiana */}
            <motion.div
              style={{ x: leftCardX, rotate: leftCardRotate }}
              initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.75, ease: EASE_OUT_EXPO }}
              className="hidden md:block md:col-span-5 md:col-start-1 mt-14 relative z-10"
            >
              <TiltCard className="rounded-[26px] surface-revio-card border border-white/12 p-8 overflow-hidden shadow-[0_40px_90px_-24px_rgba(0,0,0,0.95)]">
                <div className="relative flex items-center justify-between gap-4">
                  <div className="h-9 w-12 rounded-lg border border-white/20 bg-white/[0.04] flex items-center justify-center">
                    <div className="h-5 w-7 rounded-sm border border-white/25 grid grid-cols-2 gap-px p-0.5">
                      <span className="border-r border-white/20" />
                      <span />
                    </div>
                  </div>
                  <img
                    src={asset('/arca/arca-logo-dark.svg')}
                    alt="Logotipo de A.R.C.A."
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <p className="relative mt-14 text-sm text-zinc-400">
                  Ilustre Municipalidad de Santo Domingo
                </p>
                <p className="relative mt-1.5 font-mono text-lg tracking-[0.1em] text-white tabular-nums">
                  672 TESTS · 76 API
                </p>
                <div className="relative mt-8 flex items-center gap-8 text-xs">
                  <div>
                    <span className="block font-mono uppercase tracking-wider text-zinc-500">
                      Stack
                    </span>
                    <span className="text-zinc-200 font-medium">React · NestJS</span>
                  </div>
                  <div>
                    <span className="block font-mono uppercase tracking-wider text-zinc-500">
                      Nube
                    </span>
                    <span className="text-zinc-200 font-medium">Google Cloud</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            {/* Cubo de marca */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.6, ease: EASE_OUT_EXPO }}
              className="md:col-span-2 flex justify-center relative z-20"
            >
              <motion.div style={{ scale: cubeScale }}>
                <BrandCube progress={scrollYProgress} size={150} />
              </motion.div>
            </motion.div>

            {/* Tarjeta blanca */}
            <motion.div
              style={{ x: rightCardX, rotate: rightCardRotate }}
              initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE_OUT_EXPO }}
              className="md:col-span-4 md:col-start-9 mt-8 md:mt-20 relative z-10 max-w-sm mx-auto md:mx-0 w-full"
            >
              <div className="rounded-[24px] bg-white text-[#111113] overflow-hidden shadow-[0_30px_80px_-18px_rgba(99,91,255,0.65)]">
                <div className="bg-gradient-to-r from-[#F3F0FF] via-[#EDE9FE] to-[#F9F8FF] px-6 py-4 flex items-center gap-3">
                  <img src={asset('/arca/arca-isotipo.svg')} alt="" className="h-10 w-10 rounded-xl" />
                  <div>
                    <p className="text-sm font-semibold tracking-[-0.01em]">A.R.C.A. Municipal</p>
                    <p className="text-xs text-[#52525B]">Santo Domingo</p>
                  </div>
                </div>
                <div className="px-6 py-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#52525B]">Pull Requests integrados</p>
                    <div className="mt-1 flex items-center gap-2.5">
                      <span className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">
                        114+
                      </span>
                      <span className="inline-flex items-center rounded-md bg-[#D1FAE5] px-2 py-0.5 text-xs font-medium text-[#059669]">
                        con QA
                      </span>
                    </div>
                  </div>
                  <svg viewBox="0 0 96 36" fill="none" aria-hidden="true" className="w-24 h-9 shrink-0">
                    <motion.path
                      d="M2 30 C 18 28, 24 22, 38 23 C 52 24, 58 14, 72 12 C 82 10, 88 5, 94 3"
                      stroke="#10B981"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: 1.2, ease: EASE_OUT_EXPO }}
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
