import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const variants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}


export function Reveal({
  children,
  delay = 0,
  className,
  y,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18, margin: '-10% 0px -10% 0px' }}
      custom={delay}
      variants={
        y !== undefined
          ? {
              hidden: { opacity: 0, y },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] } },
            }
          : variants
      }
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={
        'font-label font-semibold uppercase tracking-[0.35em] text-brand-red ' +
        (className ?? '')
      }
    >
      {children}
    </p>
  )
}
