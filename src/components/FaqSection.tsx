import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { ArrowRight, CaretDown, CheckCircle } from '@phosphor-icons/react'
import { FAQ_ITEMS } from '../data/site'

const easeOutExpo = [0.22, 1, 0.36, 1] as const

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id)

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="faq"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Preguntas frecuentes</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#111113]">
              Respuestas directas antes de conversar.
            </h2>
            <p className="mt-4 text-base text-[#52525B] leading-relaxed">
              Si tienes dudas sobre plazos, propiedad intelectual o cómo adaptar A.R.C.A. en tu comuna, aquí resumimos lo más habitual.
            </p>
            <a
              href="#contacto"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#635BFF] hover:text-[#5348F5] transition-colors"
            >
              <span>Hacer una consulta directa</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Right Animated Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id
              const panelId = `faq-panel-${item.id}`
              const buttonId = `faq-button-${item.id}`

              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#F5F5F7] border border-zinc-200/80 overflow-hidden"
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#635BFF]"
                  >
                    <span className="text-base font-medium tracking-[-0.01em] text-[#111113]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: easeOutExpo }}
                      className="shrink-0 text-[#52525B]"
                    >
                      <CaretDown size={18} weight="bold" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: easeOutExpo }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#52525B] leading-relaxed border-t border-zinc-200/60">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
