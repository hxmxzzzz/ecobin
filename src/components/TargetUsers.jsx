import { motion } from 'framer-motion'
import { targetUsers } from '../data/content.js'

export default function TargetUsers() {
  return (
    <section className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">Built For</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          Wherever waste needs a system, not a schedule
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
        {targetUsers.map((u, i) => (
          <motion.div
            key={u.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="glass edge-glow rounded-2xl p-6 text-center flex flex-col items-center gap-4 hover:border-cyan/30 transition-colors animate-float"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-neon text-2xl">
              <u.icon />
            </span>
            <h3 className="font-display text-white text-sm font-medium leading-snug">
              {u.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
