import { motion } from 'framer-motion'
import { benefits } from '../data/content.js'

export default function Benefits() {
  return (
    <section className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">Benefits</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          What changes when waste becomes data
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="glass edge-glow rounded-2xl p-6 hover:shadow-glow-sm transition-shadow"
          >
            <b.icon className="text-neon text-2xl mb-4" />
            <h3 className="font-display text-white font-medium mb-1.5">{b.title}</h3>
            <p className="text-sm text-mist leading-relaxed">{b.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
