import { motion } from 'framer-motion'
import { FiTruck, FiMapPin } from 'react-icons/fi'

const bins = [
  { x: 90, y: 260, full: true },
  { x: 210, y: 120, full: false },
  { x: 340, y: 200, full: true },
  { x: 470, y: 90, full: false },
  { x: 560, y: 230, full: true },
  { x: 660, y: 130, full: false },
]

const path = 'M60,300 C160,180 220,140 300,190 S 440,90 470,90 S 600,260 660,130'

export default function RouteMap() {
  return (
    <section id="route" className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">Smart Collection Route</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          Routes that follow the bins, not the calendar
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-strong rounded-3xl p-4 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-glow bg-[length:36px_36px] opacity-30 animate-gridPan" />

        <svg viewBox="0 0 720 340" className="relative w-full h-auto">
          <defs>
            <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2ECC71" />
              <stop offset="100%" stopColor="#00E5FF" />
            </linearGradient>
          </defs>

          {/* street grid */}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={40 * (i + 1)} x2="720" y2={40 * (i + 1)} stroke="rgba(255,255,255,0.04)" />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v${i}`} x1={60 * (i + 1)} y1="0" x2={60 * (i + 1)} y2="340" stroke="rgba(255,255,255,0.04)" />
          ))}

          {/* route path */}
          <path d={path} fill="none" stroke="url(#routeGrad)" strokeWidth="2.5" strokeDasharray="6 7" opacity="0.85" />

          {/* moving vehicle */}
          <motion.g
            animate={{ offsetDistance: ['0%', '100%'] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            style={{ offsetPath: `path('${path}')`, offsetRotate: 'auto' }}
          >
            <circle r="9" fill="#00E5FF" opacity="0.25" />
            <circle r="5" fill="#00E5FF" />
          </motion.g>

          {/* bins */}
          {bins.map((b, i) => (
            <g key={i} transform={`translate(${b.x},${b.y})`}>
              <circle r="14" fill={b.full ? 'rgba(46,204,113,0.18)' : 'rgba(255,255,255,0.05)'} className={b.full ? 'animate-pulseRing' : ''} />
              <circle r="5" fill={b.full ? '#2ECC71' : '#5a6f6a'} />
            </g>
          ))}
        </svg>

        <div className="mt-6 flex flex-wrap gap-6 justify-center text-xs text-mist">
          <span className="flex items-center gap-2"><FiTruck className="text-cyan" /> Live vehicle</span>
          <span className="flex items-center gap-2"><FiMapPin className="text-neon" /> Flagged bin</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#5a6f6a]" /> Monitoring</span>
        </div>
      </motion.div>
    </section>
  )
}
