import { motion } from 'framer-motion'
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  ResponsiveContainer, XAxis, YAxis, Tooltip,
} from 'recharts'
import { FiTrash2, FiCheckCircle, FiClock, FiActivity, FiWind, FiDroplet, FiMapPin, FiBell } from 'react-icons/fi'

const barData = [
  { day: 'Mon', bins: 320 }, { day: 'Tue', bins: 410 }, { day: 'Wed', bins: 380 },
  { day: 'Thu', bins: 460 }, { day: 'Fri', bins: 520 }, { day: 'Sat', bins: 300 }, { day: 'Sun', bins: 260 },
]

const pieData = [
  { name: 'Collected', value: 68 },
  { name: 'Pending', value: 22 },
  { name: 'Alert', value: 10 },
]
const pieColors = ['#2ECC71', '#00E5FF', '#ff6b6b']

const lineData = [
  { t: '00', v: 20 }, { t: '04', v: 32 }, { t: '08', v: 55 },
  { t: '12', v: 74 }, { t: '16', v: 68 }, { t: '20', v: 88 }, { t: '24', v: 60 },
]

const widgets = [
  { icon: FiTrash2, label: 'Total Bins', value: '4,218' },
  { icon: FiCheckCircle, label: 'Collected Today', value: '1,940' },
  { icon: FiClock, label: 'Pending Collection', value: '312' },
  { icon: FiActivity, label: 'Avg Fill Level', value: '61%' },
  { icon: FiWind, label: 'CO₂ Saved', value: '3.2t' },
  { icon: FiDroplet, label: 'Fuel Saved', value: '870L' },
  { icon: FiMapPin, label: 'Clean Areas', value: '96' },
  { icon: FiBell, label: 'Active Alerts', value: '14' },
]

export default function Dashboard() {
  return (
    <section id="dashboard" className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">Dashboard Preview</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          One screen, every bin in the city
        </h2>
        <p className="text-mist mt-4 leading-relaxed">
          Illustrative data — a live deployment mirrors this view with real
          sensor feeds.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-strong rounded-3xl p-5 sm:p-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {widgets.map((w) => (
            <div key={w.label} className="glass rounded-xl p-4">
              <w.icon className="text-neon mb-3 text-lg" />
              <div className="font-mono text-xl text-white">{w.value}</div>
              <div className="text-xs text-mist mt-1">{w.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          <div className="glass rounded-2xl p-5 lg:col-span-1">
            <div className="text-sm text-white font-medium mb-4">Weekly Collections</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={barData}>
                <XAxis dataKey="day" tick={{ fill: '#a9c2ba', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: '#0a1210', border: '1px solid rgba(46,204,113,0.3)', borderRadius: 10, fontSize: 12 }}
                  cursor={{ fill: 'rgba(46,204,113,0.06)' }}
                />
                <Bar dataKey="bins" fill="#2ECC71" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass rounded-2xl p-5 lg:col-span-1 flex flex-col">
            <div className="text-sm text-white font-medium mb-4">Bin Status Split</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={45} outerRadius={70} paddingAngle={3}>
                  {pieData.map((entry, i) => (
                    <Cell key={entry.name} fill={pieColors[i]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0a1210', border: '1px solid rgba(46,204,113,0.3)', borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-1 text-xs text-mist">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: pieColors[i] }} />
                  {d.name}
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5 lg:col-span-1">
            <div className="text-sm text-white font-medium mb-4">24h Fill Trend</div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={lineData}>
                <XAxis dataKey="t" tick={{ fill: '#a9c2ba', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ background: '#0a1210', border: '1px solid rgba(0,229,255,0.3)', borderRadius: 10, fontSize: 12 }} />
                <Line type="monotone" dataKey="v" stroke="#00E5FF" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
          {[
            { label: 'Overall Efficiency', pct: 82, color: '#2ECC71' },
            { label: 'Route Accuracy', pct: 94, color: '#00E5FF' },
          ].map((c) => (
            <div key={c.label} className="flex items-center gap-4">
              <svg width="72" height="72" viewBox="0 0 72 72">
                <circle cx="36" cy="36" r="30" stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
                <circle
                  cx="36" cy="36" r="30" stroke={c.color} strokeWidth="6" fill="none"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - c.pct / 100)}`}
                  strokeLinecap="round"
                  transform="rotate(-90 36 36)"
                />
                <text x="36" y="41" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="JetBrains Mono">
                  {c.pct}%
                </text>
              </svg>
              <span className="text-sm text-mist">{c.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
