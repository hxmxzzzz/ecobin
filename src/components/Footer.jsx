import { PiTrashDuotone } from 'react-icons/pi'

const columns = [
  {
    title: 'Product',
    links: ['About', 'Features', 'Dashboard', 'Route Optimization'],
  },
  {
    title: 'Company',
    links: ['Services', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Connect',
    links: ['GitHub', 'LinkedIn', 'Twitter', 'Facebook'],
  },
]

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden">
      <svg
        className="absolute -top-1 left-0 w-full text-panel/60"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,10 1440,45 L1440,90 L0,90 Z"
        />
      </svg>

      <div className="glass-strong border-t border-white/5 pt-16 pb-8 relative">
        <div className="container-px grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl glass">
                <PiTrashDuotone className="text-neon text-lg" />
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Eco<span className="text-neon">Bin</span>
              </span>
            </div>
            <p className="text-sm text-mist leading-relaxed max-w-xs">
              Building cleaner cities through smart waste management —
              designed for Pakistan's streets.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-white text-sm font-medium mb-4">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-mist hover:text-neon transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="container-px mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-mist">© {new Date().getFullYear()} EcoBin. All rights reserved.</p>
          <p className="text-xs text-mist font-mono">Prototype — front-end only, no backend attached.</p>
        </div>
      </div>
    </footer>
  )
}
