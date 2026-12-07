import { WordReveal } from './RevioMotion'

interface TwoToneHeadingProps {
  text: string
  /** Cuántas palabras finales van en tono atenuado */
  dimLastWords?: number
  tone?: 'light' | 'dark'
  size?: 'lg' | 'md'
  className?: string
}

/**
 * Titular de sección en dos tonos (estilo Revio) que aparece palabra por palabra.
 */
export function TwoToneHeading({
  text,
  dimLastWords = 3,
  tone = 'light',
  size = 'lg',
  className = '',
}: TwoToneHeadingProps) {
  const words = text.split(' ')
  const cut = Math.max(1, words.length - dimLastWords)
  const lead = words.slice(0, cut).join(' ')
  const rest = words.slice(cut).join(' ')

  const sizeClass =
    size === 'lg'
      ? 'text-4xl sm:text-6xl leading-[1.02]'
      : 'text-3xl sm:text-5xl leading-[1.05]'
  const leadColor = tone === 'light' ? 'text-[#111113]' : 'text-white'
  const restColor = tone === 'light' ? 'text-[#A1A1AA]' : 'text-zinc-500'

  return (
    <h2 className={`mt-3 font-semibold tracking-[-0.045em] ${sizeClass} ${className}`}>
      <WordReveal text={lead} className={leadColor} inView />{' '}
      <WordReveal text={rest} className={restColor} delay={0.12} inView />
    </h2>
  )
}
