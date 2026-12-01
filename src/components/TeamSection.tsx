import { MotionConfig, motion } from 'motion/react'
import { CheckCircle } from '@phosphor-icons/react'
import { TEAM_MEMBERS } from '../data/site'
import { BlurReveal } from './RevioMotion'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

export function TeamSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="equipo"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <BlurReveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Equipo COMTech</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Cinco especialistas, un solo equipo de punta a punta.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              Trabajas directamente con quienes diseñan, programan, prueban y despliegan tu plataforma.
            </p>
          </BlurReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="group rounded-[28px] bg-[#F5F5F7] p-3 pb-6 flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(17,17,19,0.16)]"
              >
                <div>
                  <div className="aspect-square w-full rounded-[22px] overflow-hidden bg-zinc-200">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="px-2.5 pt-5">
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[#111113]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#635BFF]">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-xs text-[#52525B] leading-relaxed">
                      {member.focus}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
