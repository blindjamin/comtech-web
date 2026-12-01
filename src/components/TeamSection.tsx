import { MotionConfig, motion } from 'motion/react'
import { CheckCircle } from '@phosphor-icons/react'
import { TEAM_MEMBERS, type TeamMember } from '../data/site'

const easeOutExpo = [0.22, 1, 0.36, 1] as const

const AVATAR_TONES: Record<TeamMember['accent'], string> = {
  violet: 'bg-[#EDE9FE] text-[#635BFF] border-[#DDD6FE]',
  indigo: 'bg-[#E0E7FF] text-[#4338CA] border-[#C7D2FE]',
  mint: 'bg-[#D1FAE5] text-[#059669] border-[#A7F3D0]',
  coral: 'bg-[#FFE8E5] text-[#E11D48] border-[#FECDD3]',
  slate: 'bg-zinc-200/80 text-[#111113] border-zinc-300',
}

export function TeamSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="equipo"
        className="bg-white text-[#111113] py-20 md:py-28 border-t border-zinc-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#635BFF]">
              <CheckCircle size={16} weight="fill" aria-hidden="true" />
              <span>Equipo COMTech</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Cinco especialistas, un solo equipo responsable de punta a punta.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#52525B] leading-relaxed">
              Trabajas directamente con quienes diseñan, programan, prueban y despliegan tu plataforma — sin intermediarios.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.06,
                  ease: easeOutExpo,
                }}
                whileHover={{ y: -3 }}
                className="rounded-3xl bg-[#F5F5F7] border border-zinc-200/80 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4">
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="h-12 w-12 rounded-2xl object-cover border border-zinc-200"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`h-12 w-12 rounded-2xl border flex items-center justify-center font-mono text-sm font-semibold ${AVATAR_TONES[member.accent]}`}
                      >
                        {member.initials}
                      </div>
                    )}
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#111113]">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-[#635BFF]">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-[#52525B] leading-relaxed">
                    {member.focus}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
