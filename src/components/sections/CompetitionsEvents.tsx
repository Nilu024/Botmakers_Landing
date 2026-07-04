import { motion } from 'framer-motion'
import { Reveal, Eyebrow } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const upcoming = [
  { city: 'Event in Mumbai', date: '11/11/25', location: 'BKC', category: 'Lorem' },
  { city: 'Event in Delhi', date: '11/11/25', location: 'BKC', category: 'Lorem' },
]

const pastResults = ['Bengaluru Regionals', 'Bengaluru Regionals', 'Bengaluru Regionals']

function BracketRow({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="h-9 w-24 origin-left rounded-md bg-white/10"
    />
  )
}

export function CompetitionsEvents() {
  return (
    <section className="relative bg-background px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Competitions &amp; Events
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {/* Live Now */}
          <Reveal delay={0.05}>
            <Eyebrow>Live Now</Eyebrow>
            <Card className="mt-4 h-full bg-panel p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold">Bengaluru Regionals</h3>
                  <p className="text-sm text-white/40">Lorem Ipsum</p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-brand-red/15 px-3 py-1 font-label text-xs font-bold uppercase text-brand-red">
                  <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-brand-red" />
                  Ongoing
                </span>
              </div>
              <div className="mb-5 h-px w-full bg-white/10" />

              <div className="flex items-center justify-between gap-2 py-2">
                <div className="flex flex-col gap-3">
                  <BracketRow delay={0} />
                  <BracketRow delay={0.05} />
                  <BracketRow delay={0.1} />
                  <BracketRow delay={0.15} />
                </div>
                <div className="flex flex-col gap-10">
                  <BracketRow delay={0.2} />
                  <BracketRow delay={0.25} />
                </div>
                <BracketRow delay={0.3} />
              </div>
            </Card>
          </Reveal>

          {/* Upcoming */}
          <Reveal delay={0.15}>
            <Eyebrow>Upcoming</Eyebrow>
            <div className="mt-4 flex flex-col gap-5">
              {upcoming.map((e) => (
                <Card
                  key={e.city}
                  className="bg-panel p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-brand-red/40"
                >
                  <h3 className="font-heading text-lg font-bold">{e.city}</h3>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <p className="text-white/40">Date</p>
                      <p className="font-semibold">{e.date}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Location</p>
                      <p className="font-semibold">{e.location}</p>
                    </div>
                    <div>
                      <p className="text-white/40">Category</p>
                      <p className="font-semibold">{e.category}</p>
                    </div>
                  </div>
                  <Button variant="primary" size="default" className="mt-5 w-full">
                    Register
                  </Button>
                </Card>
              ))}
            </div>
          </Reveal>

          {/* Past Results */}
          <Reveal delay={0.25}>
            <Eyebrow>Past Results</Eyebrow>
            <Card className="mt-4 h-full bg-panel p-6">
              <div className="flex flex-col">
                {pastResults.map((r, i) => (
                  <div
                    key={i}
                    className={`group flex cursor-pointer items-center justify-between py-4 ${
                      i !== pastResults.length - 1 ? 'border-b border-white/10' : ''
                    }`}
                  >
                    <div>
                      <h4 className="font-heading font-bold transition-colors group-hover:text-brand-red">
                        {r}
                      </h4>
                      <p className="text-sm text-white/40">Lorem Ipsum</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
