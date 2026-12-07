import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

interface BlurRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/**
 * Revio-inspired blur-to-sharp scroll entrance.
 * Uses GPU-friendly opacity, transform, and subtle filter settle.
 */
export function BlurReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface TiltCardProps {
  children: ReactNode
  className?: string
}

/**
 * Tactile 3D perspective card driven by MotionValues (zero React re-renders).
 */
export function TiltCard({ children, className = '' }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 })

  const rotateX = useTransform(smoothY, [0, 1], [5.5, -5.5])
  const rotateY = useTransform(smoothX, [0, 1], [-6.5, 6.5])
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%'])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
    mouseX.set(x)
    mouseY.set(y)
  }

  const handlePointerLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        className={`relative ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 58%)`,
            ),
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      </motion.div>
    </div>
  )
}

interface WordRevealProps {
  text: string
  className?: string
  delay?: number
  /** Si es true, anima al entrar en pantalla; si no, al montar */
  inView?: boolean
}

/**
 * Titular que aparece palabra por palabra, de borroso a nítido (estilo Revio).
 */
export function WordReveal({ text, className = '', delay = 0, inView = false }: WordRevealProps) {
  const words = text.split(' ')
  const target = { opacity: 1, y: 0, filter: 'blur(0px)' }
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: '0.35em', filter: 'blur(12px)' }}
          {...(inView
            ? { whileInView: target, viewport: { once: true, amount: 0.15 } }
            : { animate: target })}
          transition={{ duration: 0.8, delay: delay + i * 0.07, ease: EASE_OUT_EXPO }}
          className="inline-block will-change-transform"
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  )
}
