import { motion, type MotionValue, useTransform } from 'motion/react'

interface BrandCubeProps {
  /** Progreso de scroll 0..1 que hace girar el cubo */
  progress: MotionValue<number>
  size?: number
  className?: string
}

/**
 * Cubo 3D en CSS puro con los colores de marca COMTech.
 * Gira con el scroll (MotionValue, sin re-renders) y flota en reposo.
 */
export function BrandCube({ progress, size = 160, className = '' }: BrandCubeProps) {
  const rotateY = useTransform(progress, [0, 1], [38, 218])
  const rotateX = useTransform(progress, [0, 1], [-24, 16])
  const half = size / 2

  const face = 'absolute inset-0 rounded-[10%] [backface-visibility:hidden]'

  return (
    <motion.div
      aria-hidden="true"
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none ${className}`}
      style={{ width: size, height: size, perspective: 900 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d', rotateX, rotateY }}
      >
        {/* Frente */}
        <div
          className={`${face} cube-face-front`}
          style={{ transform: `translateZ(${half}px)` }}
        >
          <div className="absolute inset-[26%] grid grid-cols-2 gap-[10%]">
            <span className="rounded-[18%] bg-white/90" />
            <span className="rounded-[18%] bg-white/90" />
            <span className="rounded-[18%] bg-white/90" />
            <span className="rounded-[18%] bg-[#FF5A4E]" />
          </div>
        </div>
        {/* Atrás */}
        <div
          className={`${face} cube-face-side`}
          style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
        />
        {/* Derecha */}
        <div
          className={`${face} cube-face-side`}
          style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
        />
        {/* Izquierda */}
        <div
          className={`${face} cube-face-side`}
          style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
        />
        {/* Arriba */}
        <div
          className={`${face} cube-face-top`}
          style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
        />
        {/* Abajo */}
        <div
          className={`${face} cube-face-side`}
          style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
        />
      </motion.div>
    </motion.div>
  )
}
