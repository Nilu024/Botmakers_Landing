import { motion } from 'framer-motion'
import { Reveal } from '@/components/Reveal'

const points = [
  {
    n: '1.',
    title: 'Structured Events',
    text: '"From one-off events to a year-round competitive season."',
  },
  {
    n: '2.',
    title: 'Digital Identity',
    text: '"Your professional robotics legacy, tracked and verified."',
  },
  {
    n: '3.',
    title: 'National Ranking',
    text: '"Benchmark your skills against the best engineers in India."',
  },
  {
    n: '4.',
    title: 'Career Pathway',
    text: '"Turning arena victories into real-world industry opportunities."',
  },
]

function CircuitGraphic() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
      <circle cx="130" cy="130" r="34" stroke="#3b7bf6" strokeWidth="1.5" opacity="0.6" />
      <circle cx="130" cy="130" r="20" stroke="#ef4136" strokeWidth="1.5" />
      <text x="130" y="135" textAnchor="middle" fontSize="14" fill="white" fontFamily="Orbitron">
        BL
      </text>
      {[
        [130, 40], [220, 90], [220, 170], [130, 220], [40, 170], [40, 90],
      ].map(([x, y], i) => (
        <g key={i}>
          <motion.line
            x1="130" y1="130" x2={x} y2={y}
            stroke="#2a2a2f" strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.15 }}
          />
          <motion.circle
            cx={x} cy={y} r="4"
            fill={i % 2 === 0 ? '#ef4136' : '#3b7bf6'}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.15 }}
          />
        </g>
      ))}
    </svg>
  )
}

export function WhatIsBotLeague() {
  return (
    <section className="bg-background px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-black uppercase tracking-tight sm:text-4xl">
            What is BotLeague?
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <span className="font-heading text-2xl font-black text-brand-red">{p.n}</span>
                <h3 className="mt-1 font-heading text-lg font-bold uppercase tracking-wide">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/45">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="hidden items-center justify-center lg:flex">
            <div className="h-64 w-64 opacity-80">
              <CircuitGraphic />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
