import { useRef, type ComponentType } from 'react'
import { MotionConfig, motion, type MotionValue, useScroll, useTransform } from 'motion/react'
import {
  Atom,
  CheckCircle,
  Cloud,
  Database,
  FileTs,
  GitBranch,
  Hexagon,
  HardDrives,
  Package,
  RocketLaunch,
  Wind,
  type IconProps,
} from '@phosphor-icons/react'
import { TECH_STACK } from '../data/site'
import { TwoToneHeading } from './TwoToneHeading'

const ICONS: Record<string, ComponentType<IconProps>> = {
  React: Atom,
  TypeScript: FileTs,
  Astro: RocketLaunch,
  NestJS: HardDrives,
  'Node.js': Hexagon,
  'MySQL / PostgreSQL': Database,
  'Tailwind CSS': Wind,
  Docker: Package,
  'Google Cloud': Cloud,
  'GitHub Actions': GitBranch,
}

// Posiciones (en % del escenario) y velocidad de paralaje de cada ficha
const LAYOUT: { left: number; top: number; speed: number; tint: string }[] = [
  { left: 6, top: 14, speed: -70, tint: '#635BFF' },
  { left: 78, top: 10, speed: -40, tint: '#2563EB' },
  { left: 20, top: 74, speed: 50, tint: '#FF5A4E' },
  { left: 64, top: 78, speed: 70, tint: '#E0234E' },
  { left: 1, top: 46, speed: 30, tint: '#059669' },
  { left: 85, top: 46, speed: -30, tint: '#0EA5E9' },
  { left: 40, top: 8, speed: -60, tint: '#06B6D4' },
  { left: 44, top: 84, speed: 40, tint: '#2496ED' },
  { left: 70, top: 28, speed: 60, tint: '#4285F4' },
  { left: 18, top: 30, speed: -50, tint: '#111113' },
]

interface TileProps {
  label: string
  index: number
  progress: MotionValue<number>
}

function StackTile({ label, index, progress }: TileProps) {
  const spot = LAYOUT[index % LAYOUT.length]
  const y = useTransform(progress, [0, 1], [spot.speed, -spot.speed])
  const Icon = ICONS[label] ?? Atom

  return (
    <motion.div
      style={{ left: `${spot.left}%`, top: `${spot.top}%`, y }}
      className="absolute"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4 + (index % 4), repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.08, rotate: -3 }}
          className="flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 shadow-[0_18px_40px_-18px_rgba(17,17,19,0.28)] ring-1 ring-black/[0.04]"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
            style={{ background: spot.tint }}
          >
            <Icon size={19} weight="bold" aria-hidden="true" />
          </span>
          <span className="pr-1 text-sm font-semibold tracking-[-0.01em] text-[#111113] whitespace-nowrap">
            {label}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function StackOrbit() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={ref}
        id="stack"
        aria-label="Tecnologías con las que construimos"
        className="relative overflow-hidden bg-[#F5F5F7] text-[#111113] py-24 md:py-0"
      >
        {/* Escritorio: fichas flotando alrededor del titular */}
        <div className="relative mx-auto hidden md:block h-[680px] max-w-7xl px-6">
          {TECH_STACK.map((tech, i) => (
            <StackTile key={tech} label={tech} index={i} progress={scrollYProgress} />
          ))}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Stack</span>
            </div>
            <TwoToneHeading
              text="Construimos con las herramientas que usan los equipos serios."
              dimLastWords={5}
              className="max-w-[46rem]"
            />
          </div>
        </div>

        {/* Móvil: titular + nube de fichas */}
        <div className="md:hidden px-6 text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
            <CheckCircle size={16} weight="fill" aria-hidden="true" />
            <span>Stack</span>
          </div>
          <TwoToneHeading
            text="Construimos con las herramientas que usan los equipos serios."
            dimLastWords={5}
          />
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {TECH_STACK.map((tech) => {
              const Icon = ICONS[tech] ?? Atom
              return (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold shadow-[0_10px_24px_-16px_rgba(17,17,19,0.3)]"
                >
                  <Icon size={16} weight="bold" className="text-[#635BFF]" aria-hidden="true" />
                  {tech}
                </span>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
