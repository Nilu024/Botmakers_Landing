import { motion } from 'framer-motion'
import { Wrench, Landmark, Trophy, Users } from 'lucide-react'
import { Reveal, Eyebrow } from '@/components/Reveal'

const steps = [
  { icon: Wrench, step: 'Step 1', title: 'Build Your Team' },
  { icon: Landmark, step: 'Step 2', title: 'Compete Across India' },
  { icon: Trophy, step: 'Step 3', title: 'Earn National Ranking & Value' },
  { icon: Users, step: 'Step 4', title: 'Join The League' },
]

export function UserJourney() {
  return (
    <section className="px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-panel px-6 py-16 sm:px-14">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,123,246,0.12),transparent_60%)]" />

            <div className="relative text-center">
              <Eyebrow>User Journey</Eyebrow>
              <h2 className="mt-3 font-heading text-3xl font-black uppercase tracking-tight sm:text-4xl">
                Your Path To The League
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/40">
                Lorem Ipsum Lorem Ipsum Lorem Ipsum
              </p>
            </div>

            <div className="relative mt-16 grid grid-cols-2 gap-y-14 md:grid-cols-4 md:gap-y-0">
              {/* connecting line for desktop */}
              <div className="absolute left-[12.5%] right-[12.5%] top-[38px] hidden h-[2px] bg-gradient-to-r from-brand-blue/20 via-brand-blue to-brand-blue/20 md:block" />

              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="relative z-10 flex h-[76px] w-[76px] items-center justify-center rounded-full border-2 border-brand-blue bg-panel text-white shadow-[0_0_20px_rgba(59,123,246,0.25)]"
                  >
                    <s.icon size={30} strokeWidth={1.75} />
                  </motion.div>
                  <span className="mt-1 h-6 w-[2px] bg-white/15 md:hidden" />
                  <p className="mt-4 font-label text-xs font-bold uppercase tracking-widest text-brand-red">
                    {s.step}
                  </p>
                  <p className="mt-1 max-w-[9rem] font-heading text-sm font-bold uppercase leading-snug">
                    {s.title}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
