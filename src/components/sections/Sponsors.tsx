import { Cog, Bot as BotIcon, CircleDot, Truck, Landmark, Radar } from 'lucide-react'
import { Reveal, Eyebrow } from '@/components/Reveal'

const sponsors = [
  { name: 'NIT Delhi', icon: Cog },
  { name: 'Indian BIT', icon: BotIcon },
  { name: 'NIT Silchar', icon: CircleDot },
  { name: 'Robo Company', icon: Truck },
  { name: 'IIT Bombay', icon: Landmark },
  { name: 'Robo Company', icon: Radar },
]

export function Sponsors() {
  return (
    <section className="bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow className="text-lg">Backed By</Eyebrow>
          <h2 className="mt-2 font-heading text-5xl font-black uppercase tracking-tight sm:text-4xl">
            Sponsors
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
          {sponsors.map((s, i) => (
            <Reveal key={s.name + i} delay={i * 0.05}>
              <div className="flex items-center gap-3 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0">
                <div className="flex h-auto! w-auto shrink-0 items-center justify-center rounded-full text-white/80">
                  <s.icon size={80} strokeWidth={1.5} />
                </div>
                <span className="font-label text-xl font-semibold uppercase tracking-wide">
                  {s.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
