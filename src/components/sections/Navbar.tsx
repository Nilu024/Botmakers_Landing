import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'

const links = ['Events', 'Programs', 'Community', 'Ranks']

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-background/85 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-brand-blue to-brand-red text-white">
            <Bot size={20} strokeWidth={2.5} />
            <span className="absolute -inset-0.5 rounded-md bg-brand-red/40 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-wide">
            <span className="text-white">BOT</span>
            <span className="text-brand-red">LEAGUE</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link, i) => (
            <li key={link} className="relative">
              <a
                href="#"
                className={`font-label text-sm font-semibold tracking-wide transition-colors ${
                  i === 0 ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {link}
              </a>
              {i === 0 && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 h-[2px] w-full bg-brand-red"
                />
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="outline" size="sm">
            Login
          </Button>
          <Button variant="primary" size="sm">
            Register Now
          </Button>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-background/95 backdrop-blur md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {links.map((link) => (
                <a key={link} href="#" className="font-label text-base font-semibold text-white/80">
                  {link}
                </a>
              ))}
              <div className="mt-2 flex gap-3">
                <Button variant="outline" size="sm" className="flex-1">
                  Login
                </Button>
                <Button variant="primary" size="sm" className="flex-1">
                  Register Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
