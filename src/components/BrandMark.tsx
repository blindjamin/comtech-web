/**
 * LOGO TEMPORAL DE COMTech (componente desacoplado)
 *
 * Para reemplazar este isotipo cuando tengan el rediseño oficial:
 * 1. Edita únicamente este archivo (puedes cambiar el <svg> por <img src="/logo.svg" ... />).
 * 2. Toda la navegación, hero y footer consumen <BrandMark />, por lo que se actualizará
 *    automáticamente en todo el sitio.
 */

interface BrandMarkProps {
  theme?: 'dark' | 'light'
  size?: 'sm' | 'md'
  showWordmark?: boolean
}

export function BrandMark({
  theme = 'dark',
  size = 'md',
  showWordmark = true,
}: BrandMarkProps) {
  const squareFill = theme === 'dark' ? '#FFFFFF' : '#111113'
  const textColor = theme === 'dark' ? 'text-white' : 'text-[#111113]'
  const iconSize = size === 'sm' ? 'h-5 w-5' : 'h-7 w-7'
  const textSize = size === 'sm' ? 'text-base' : 'text-lg'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className={`${iconSize} shrink-0`}
      >
        <rect x="2" y="2" width="10" height="10" rx="2.2" fill={squareFill} />
        <rect x="16" y="2" width="10" height="10" rx="2.2" fill="#635BFF" />
        <rect x="2" y="16" width="10" height="10" rx="2.2" fill={squareFill} />
      </svg>
      {showWordmark && (
        <span
          className={`${textSize} font-semibold tracking-[-0.03em] ${textColor}`}
        >
          COMTech
        </span>
      )}
    </span>
  )
}
