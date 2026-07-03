import { motion } from 'framer-motion'
import { futureEnhancements } from '../data/content.js'

export default function FutureEnhancements() {
  return (
    <section className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">What's Next</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          The roadmap beyond real-time monitoring
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {futureEnhancements.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.09 }}
            whileHover={{ y: -6 }}
            className="relative glass edge-glow rounded-2xl p-6 overflow-hidden"
          >
            <div className="absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-cyan/10 blur-2xl" />
            <f.icon className="relative text-cyan text-2xl mb-4" />
            <h3 className="relative font-display text-white font-medium mb-1.5">{f.title}</h3>
            <p className="relative text-sm text-mist leading-relaxed">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
