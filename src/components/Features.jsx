import { motion } from 'framer-motion'
import { features } from '../data/content.js'

export default function Features() {
  return (
    <section id="features" className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">Features</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          Everything a city needs to run waste like infrastructure
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: 'easeOut' }}
            whileHover={{ y: -8, rotate: -0.5 }}
            className="group relative glass edge-glow rounded-2xl p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-neon/20 to-cyan/10 text-neon text-xl mb-6 shadow-glow-sm group-hover:shadow-glow-cyan group-hover:text-cyan transition-all">
              <f.icon />
            </div>
            <h3 className="font-display text-white font-medium mb-2">{f.title}</h3>
            <p className="text-sm text-mist leading-relaxed">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
