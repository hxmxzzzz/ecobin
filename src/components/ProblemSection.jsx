import { motion } from 'framer-motion'
import { problems } from '../data/content.js'

export default function ProblemSection() {
  return (
    <section id="problem" className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">The Problem</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          Cities are drowning in what they can't see
        </h2>
        <p className="text-mist mt-4 leading-relaxed">
          Traditional waste collection runs on fixed schedules, not real
          conditions — and the gap between the two shows up on every street
          corner.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {problems.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: i * 0.07, ease: 'easeOut' }}
            whileHover={{ y: -6 }}
            className="group relative glass edge-glow rounded-2xl p-6 overflow-hidden"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-neon/10 blur-2xl group-hover:bg-neon/20 transition-colors" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-neon text-xl mb-5 group-hover:text-cyan group-hover:bg-cyan/10 transition-colors">
              <p.icon />
            </div>
            <h3 className="relative font-display text-lg text-white font-medium mb-2">
              {p.title}
            </h3>
            <p className="relative text-sm text-mist leading-relaxed">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
