import { motion } from 'framer-motion'
import { Radio, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden pt-24">
      {/* background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1600&q=80"
          alt="Robotics arena battle"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      {/* scanline ambience */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        <div className="animate-scan h-1/3 w-full bg-gradient-to-b from-transparent via-brand-blue/40 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
          </span>
          <span className="font-label text-xs font-bold uppercase tracking-wider text-white/90">
            Live: Episode 14 · Bengaluru Regionals
          </span>
          <a href="#" className="ml-1 flex items-center gap-1 font-label text-xs font-bold uppercase text-brand-red hover:text-white transition-colors">
            Watch Live <ArrowRight size={12} />
          </a>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl font-heading text-[2.6rem] font-black uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          India's Ultimate
          <br />
          <span className="text-outline">Robotics Arena</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-md font-label text-lg font-medium text-white/70"
        >
          Build. Compete. Rank. The national ecosystem for robotics arena.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <Button variant="primary" size="lg">
            Create Account
          </Button>
          <Button variant="outline" size="lg">
            Explore Events
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8 hidden text-white/40 lg:block animate-float">
        <Radio size={30} />
      </div>
    </section>
  )
}
