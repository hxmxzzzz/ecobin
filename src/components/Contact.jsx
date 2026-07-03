import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiMail, FiPhone, FiSend, FiCheck } from 'react-icons/fi'
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', phone: '', message: '' })
    }, 2600)
  }

  const field = (key, label, type = 'text') => (
    <div className="relative">
      <input
        type={type}
        required
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder=" "
        className="peer w-full rounded-xl glass px-4 pt-5 pb-2 text-white text-sm outline-none focus:border-neon/50 transition-colors placeholder-transparent"
      />
      <label className="absolute left-4 top-3.5 text-mist text-sm transition-all peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]">
        {label}
      </label>
    </div>
  )

  return (
    <section id="contact" className="section container-px">
      <div className="grid lg:grid-cols-5 gap-10">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <span className="eyebrow">Contact</span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">
            Bring EcoBin to your city
          </h2>
          <p className="text-mist mt-4 leading-relaxed max-w-sm">
            Tell us about your zone, campus, or district — we'll walk you
            through a pilot deployment.
          </p>

          <div className="mt-8 flex flex-col gap-4 text-sm">
            <div className="flex items-center gap-3 text-mist">
              <FiMapPin className="text-neon" /> Karachi, Pakistan
            </div>
            <div className="flex items-center gap-3 text-mist">
              <FiMail className="text-neon" /> hello@ecobin.pk
            </div>
            <div className="flex items-center gap-3 text-mist">
              <FiPhone className="text-neon" /> +92 300 1234567
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            {[FaGithub, FaLinkedin, FaTwitter, FaFacebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                data-cursor="hover"
                className="flex h-10 w-10 items-center justify-center rounded-full glass text-mist hover:text-neon hover:border-neon/40 transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          onSubmit={submit}
          className="lg:col-span-3 glass-strong rounded-3xl p-6 sm:p-8 flex flex-col gap-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            {field('name', 'Name')}
            {field('email', 'Email', 'email')}
          </div>
          {field('phone', 'Phone')}
          <div className="relative">
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder=" "
              className="peer w-full rounded-xl glass px-4 pt-5 pb-2 text-white text-sm outline-none focus:border-neon/50 transition-colors placeholder-transparent resize-none"
            />
            <label className="absolute left-4 top-3.5 text-mist text-sm transition-all peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]">
              Message
            </label>
          </div>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.96 }}
            data-cursor="hover"
            className="relative mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-neon px-7 py-3.5 font-semibold text-void overflow-hidden shadow-glow-sm hover:shadow-glow transition-shadow"
          >
            {sent ? (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                <FiCheck /> Message Sent
              </motion.span>
            ) : (
              <span className="flex items-center gap-2">
                Send Message <FiSend />
              </span>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
