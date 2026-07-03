import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PiTrashDuotone } from 'react-icons/pi'
import { FiMenu, FiX } from 'react-icons/fi'

const links = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#solution' },
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Route', href: '#route' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container-px flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group" data-cursor="hover">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl glass edge-glow">
            <PiTrashDuotone className="text-neon text-lg" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Eco<span className="text-neon">Bin</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full glass px-2 py-1.5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor="hover"
              className="px-4 py-1.5 text-sm text-mist hover:text-white transition-colors rounded-full hover:bg-white/5 font-body"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          data-cursor="hover"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-neon px-5 py-2.5 text-sm font-semibold text-void shadow-glow-sm hover:shadow-glow transition-shadow"
        >
          Get EcoBin
        </a>

        <button
          className="lg:hidden text-white text-2xl"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden mx-4 mt-3 glass rounded-2xl overflow-hidden"
        >
          <div className="flex flex-col p-4 gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-mist hover:text-white text-sm rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 text-center rounded-full bg-neon px-5 py-2.5 text-sm font-semibold text-void"
            >
              Get EcoBin
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
