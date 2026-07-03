import { motion } from 'framer-motion'
import { howSteps } from '../data/content.js'

export default function HowItWorks() {
  return (
    <section className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">How EcoBin Works</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          Seven steps, fully automatic
        </h2>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute top-[38px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/50 to-transparent" />
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 lg:gap-3">
          {howSteps.map((step, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              className="relative flex lg:flex-col items-center lg:items-start gap-4 lg:gap-4 lg:w-[13%]"
            >
              <div className="relative flex-shrink-0">
                <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full glass-strong text-neon font-mono text-sm">
                  {i + 1}
                </span>
              </div>
              <p className="text-sm text-mist leading-snug lg:mt-1">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
