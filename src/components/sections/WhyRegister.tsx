import { motion } from 'framer-motion'
import { Medal, Gavel, Briefcase, Zap, UserStar, User } from 'lucide-react'
import { Reveal, Eyebrow } from '@/components/Reveal'

const advantages = [
  {
    icon: Medal,
    title: 'National Recognition',
    text: '"Benchmark your skills on India\'s official robotics leaderboard."',
  },
  {
    icon: Gavel,
    title: 'Fair Judging',
    text: '"Compete with confidence under standardized, expert-led evaluation."',
  },
  {
    icon: Briefcase,
    title: 'Career Ops',
    text: '"Bridge the gap between arena victories and top-tier tech placements."',
  },
  {
    icon: Zap,
    title: 'High-Energy Eco',
    text: '"Join a nationwide community of elite innovators and robotics athletes."',
  },
]

const leaderboard = [
  { rank: '02', name: 'Player Name', score: '22000' },
  { rank: '03', name: 'Player Name', score: '20030' },
  { rank: '04', name: 'Player Name', score: '19500' },
  { rank: '05', name: 'Player Name', score: '15060' },
  { rank: '06', name: 'Player Name', score: '13865' },
  { rank: '07', name: 'Player Name', score: '10954' },
  { rank: '08', name: 'Player Name', score: '9057' },
]

export function WhyRegister() {
  return (
    <section className="bg-background px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow className="text-2xl">Why Register?</Eyebrow>
          <h2 className="mt-2 font-heading text-4xl font-black uppercase tracking-tight sm:text-5xl">
            The League Advantage
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-9">
            {advantages.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1}>
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center text-brand-red">
                    <a.icon size={40} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-extrabold uppercase tracking-wide">
                      {a.title}
                    </h3>
                    <p className="mt-1 text-md leading-relaxed text-white/45">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-brand-blue/30 bg-panel p-5 shadow-[0_0_60px_-15px_rgba(59,123,246,0.35)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(59,123,246,0.15),transparent_70%)]" />
              <div className="relative mb-5 flex items-center gap-2 text-white">
                <p className="font-label text-lg font-bold uppercase m-auto">Leaderboard</p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative mb-4 flex items-center justify-between rounded-lg border border-brand-yellow/40 bg-brand-yellow/[0.07] px-4 py-3"
              >
                <div className="flex flex-col items-center justify-center w-full">
                  <UserStar className="size-4 text-brand-yellow" />
                  <p className="font-label text-[11px] font-bold uppercase">
                    #01 · Player Name
                  </p>
                  <p className="font-heading text-md font-black">508754</p>
                </div>
              </motion.div>

              <div className="relative flex flex-col gap-2">
                {leaderboard.map((p, i) => (
                  <motion.div
                    key={p.rank}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-label text-xs font-bold text-white/40">{p.rank}</span>
                      <User
                        className={
                          p.rank === '02' || p.rank === '03'
                            ? 'size-4 text-brand-blue/90 border bg-brand-blue/10 rounded-full'
                            : 'size-3.5 text-brand-yellow border border-brand-yellow/40 rounded-full'
                        }
                      />
                      <span className="text-white/80">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-sm font-bold">{p.score}</span>
                      <Medal
                        className={
                          p.rank === '02' || p.rank === '03'
                            ? 'size-4 text-brand-blue'
                            : 'size-4 text-brand-red'
                        }
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
