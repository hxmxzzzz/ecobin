import { motion } from 'framer-motion'
import { workflow } from '../data/content.js'

export default function SolutionTimeline() {
  return (
    <section id="solution" className="section container-px relative">
      <div className="max-w-2xl mb-16 mx-auto text-center">
        <span className="eyebrow">Our Solution</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          One sensor loop, from bin to clean street
        </h2>
        <p className="text-mist mt-4 leading-relaxed">
          EcoBin closes the loop between what's happening on the ground and
          what the collection crew does next.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon/60 via-cyan/40 to-transparent sm:-translate-x-1/2" />
        <div className="flex flex-col gap-10">
          {workflow.map((step, i) => {
            const leftSide = i % 2 === 0
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: leftSide ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`relative flex items-start gap-5 sm:gap-0 sm:grid sm:grid-cols-2 ${
                  leftSide ? '' : ''
                }`}
              >
                <div
                  className={`hidden sm:block ${
                    leftSide ? 'order-1 text-right pr-10' : 'order-3 pl-10 col-start-2'
                  }`}
                >
                  {leftSide && (
                    <>
                      <h3 className="font-display text-white text-lg font-medium">{step.title}</h3>
                      <p className="text-mist text-sm mt-1">{step.text}</p>
                    </>
                  )}
                </div>

                <div className="relative z-10 flex-shrink-0 sm:order-2 sm:mx-auto flex items-center justify-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full glass-strong text-xs font-mono text-neon">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute h-10 w-10 rounded-full border border-neon/30 animate-pulseRing" />
                </div>

                <div className="sm:hidden flex-1">
                  <h3 className="font-display text-white text-lg font-medium">{step.title}</h3>
                  <p className="text-mist text-sm mt-1">{step.text}</p>
                </div>

                <div className={`hidden sm:block ${leftSide ? 'order-3 pl-10' : 'order-1 text-right pr-10'}`}>
                  {!leftSide && (
                    <>
                      <h3 className="font-display text-white text-lg font-medium">{step.title}</h3>
                      <p className="text-mist text-sm mt-1">{step.text}</p>
                    </>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
