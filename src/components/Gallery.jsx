import { motion } from 'framer-motion'
import { galleryItems } from '../data/content.js'
import { PiTrashDuotone, PiCityDuotone, PiDesktopTowerDuotone, PiTruckDuotone, PiCpuDuotone, PiChartLineUpDuotone } from 'react-icons/pi'

const icons = [PiTrashDuotone, PiCityDuotone, PiDesktopTowerDuotone, PiTruckDuotone, PiCpuDuotone, PiChartLineUpDuotone]
const grads = [
  'from-neon/25 to-transparent',
  'from-cyan/25 to-transparent',
  'from-neon/20 to-cyan/10',
  'from-cyan/20 to-neon/10',
  'from-neon/25 to-transparent',
  'from-cyan/25 to-transparent',
]

export default function Gallery() {
  return (
    <section className="section container-px">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow">Project Gallery</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
          Inside the EcoBin deployment
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryItems.map((g, i) => {
          const Icon = icons[i % icons.length]
          return (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.09 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass edge-glow"
              data-cursor="hover"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${grads[i % grads.length]} bg-void`} />
              <div className="absolute inset-0 bg-grid-glow bg-[length:24px_24px] opacity-40" />
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.4 }}
              >
                <Icon className="text-5xl text-white/80" />
              </motion.div>
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-void/90 to-transparent">
                <span className="eyebrow">{g.tag}</span>
                <h3 className="text-white font-display text-sm mt-1">{g.title}</h3>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
