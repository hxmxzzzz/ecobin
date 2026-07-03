import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiArrowRight, FiPlayCircle, FiChevronDown } from 'react-icons/fi'
import SmartBin3D from './SmartBin3D.jsx'
import ParticlesBackground from './ParticlesBackground.jsx'

function Counter({ to, suffix = '', duration = 1.8 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const start = performance.now()
          const tick = (now) => {
            const p = Math.min((now - start) / (duration * 1000), 1)
            setVal(Math.floor(p * to))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          obs.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    if (el) obs.observe(el)
    return () => obs.disconnect()
  }, [to, duration])

  return (
    <span ref={ref} className="font-mono">
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 60, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 60, damping: 18 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const stats = [
    { to: 4200, suffix: '+', label: 'Bins Monitored' },
    { to: 96, suffix: '%', label: 'On-Time Collection' },
    { to: 38, suffix: '%', label: 'Fuel Reduced' },
  ]

  return (
    <section
      id="top"
      onMouseMove={handleMove}
      className="section relative min-h-screen flex items-center overflow-hidden pt-32"
    >
      <ParticlesBackground count={22} />

      {/* light rays */}
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[560px] w-[220px] rotate-12 bg-gradient-to-b from-neon/20 via-neon/0 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -top-32 right-1/4 h-[480px] w-[180px] -rotate-12 bg-gradient-to-b from-cyan/20 via-cyan/0 to-transparent blur-3xl" />

      <div className="container-px relative z-10 grid lg:grid-cols-2 gap-16 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse" />
            <span className="eyebrow">Live across Pakistan's cities</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.03] tracking-tight text-white">
            Eco<span className="text-gradient">Bin</span>
            <br />
            <span className="text-3xl sm:text-4xl xl:text-5xl text-mist font-normal">
              Smart Waste Management System
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-mist/90 text-lg leading-relaxed">
            Monitor waste bins in real time, optimize collection routes, reduce
            pollution, and build cleaner cities with intelligent waste
            monitoring.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#features"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full bg-neon px-7 py-3.5 font-semibold text-void shadow-glow-sm hover:shadow-glow transition-all"
            >
              Explore System
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#solution"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-semibold text-white hover:border-cyan/40 transition-colors"
            >
              <FiPlayCircle className="text-cyan text-lg" />
              Watch Demo
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-semibold text-white">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <div className="text-xs text-mist mt-1 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
          style={{ rotateX: rx, rotateY: ry }}
          className="relative h-[420px] sm:h-[520px] xl:h-[620px]"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-neon/10 to-cyan/10 blur-2xl" />
          <SmartBin3D />

          {/* floating readout cards */}
          <motion.div
            className="absolute top-6 left-0 glass rounded-xl px-4 py-3 text-xs font-mono"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="text-mist">FILL LEVEL</div>
            <div className="text-neon text-base mt-0.5">72%</div>
          </motion.div>
          <motion.div
            className="absolute bottom-10 right-0 glass rounded-xl px-4 py-3 text-xs font-mono"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          >
            <div className="text-mist">STATUS</div>
            <div className="text-cyan text-base mt-0.5">Scanning…</div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#problem"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-mist text-xs"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        data-cursor="hover"
      >
        <span className="eyebrow">Scroll</span>
        <FiChevronDown />
      </motion.a>
    </section>
  )
}
