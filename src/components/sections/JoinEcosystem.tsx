import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const forms = [
  { title: 'Become in Judge', field3: 'Enroll' },
  { title: 'Volunteer', field3: 'Enroll' },
  { title: 'Community Member', field3: 'Enroll' },
]

function SignupCard({ title, field3, delay }: { title: string; field3: string; delay: number }) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <Reveal delay={delay}>
      <Card className="h-full bg-panel p-6">
        <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide">{title}</h3>
        <form
          className="mt-5 flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
            setTimeout(() => setSubmitted(false), 2200)
          }}
        >
          <Input placeholder="Name" required />
          <Input placeholder="Location" required />
          <Input placeholder={field3} required />
          <Button type="submit" variant="primary" className="mt-2 w-full rounded-md text-xl" disabled={submitted}>
            <motion.span
              key={submitted ? 'done' : 'idle'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2"
            >
              {submitted ? (
                <>
                  <Check size={16} /> Signed Up
                </>
              ) : (
                'Sign Up'
              )}
            </motion.span>
          </Button>
        </form>
      </Card>
    </Reveal>
  )
}

export function JoinEcosystem() {
  return (
    <section className="bg-background px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="font-heading text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Join The Ecosystem
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((f, i) => (
            <SignupCard key={f.title} title={f.title} field3={f.field3} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
