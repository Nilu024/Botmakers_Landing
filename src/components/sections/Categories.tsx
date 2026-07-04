import { motion } from 'framer-motion'
import { Box, Lightbulb, HardHat, BrainCircuit, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/Reveal'

const categories = [
  { icon: Box, title: 'Mini Makers', desc: 'Where Creativity Meets Logic.', highlight: true },
  { icon: Lightbulb, title: 'Junior Innovators', desc: 'Engineering & Strategy Fundamentals.' },
  { icon: HardHat, title: 'Young Engineers', desc: 'Advanced Wireless & Autonomous Control.' },
  { icon: BrainCircuit, title: 'Robo Minds', desc: 'Elite Professional Sports & Robotics.' },
]

export function Categories() {
  return (
    <section className="bg-background px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Categories
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={`h-full rounded-xl border p-6 ${
                  c.highlight
                    ? 'border-brand-yellow/70 bg-gradient-to-b from-brand-yellow/[0.08] to-transparent'
                    : 'border-white/10 bg-panel'
                }`}
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full border ${
                    c.highlight ? 'border-brand-yellow text-brand-yellow' : 'border-brand-yellow/70 text-brand-yellow'
                  }`}
                >
                  <c.icon size={26} strokeWidth={1.75} />
                </div>
                <h3 className="font-heading text-lg font-extrabold uppercase leading-tight">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-white/45">{c.desc}</p>
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-brand-red transition-all hover:gap-2.5 hover:text-white"
                >
                  Learn More <ArrowRight size={13} />
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
