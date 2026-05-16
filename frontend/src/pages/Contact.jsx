import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields', { style: { background: '#111', color: '#f5f0e8' } })
      return
    }
    setSent(true)
    toast.success('Message sent! We\'ll respond within 24 hours.', {
      style: { background: '#111', color: '#f5f0e8', border: '1px solid #c9a84c33' },
      duration: 5000,
    })
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-dark-800 pt-24">
      {/* Hero */}
      <div className="border-b border-dark-400 py-16 px-4 md:px-8 text-center bg-dark-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle mb-3">We'd Love to Hear From You</p>
          <h1 className="font-serif text-4xl md:text-6xl text-cream">Contact Us</h1>
          <div className="gold-line w-24 mx-auto mt-4" />
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 space-y-8"
          >
            <div>
              <p className="section-subtitle mb-4">Get in Touch</p>
              <p className="text-cream/60 text-sm leading-relaxed">
                Have a question about our fragrances, an order, or just want to say hello? We respond to all messages within 24 hours.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <FiMail size={13} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-1">Email</p>
                  <a href="mailto:info@dnorebrands.com" className="text-cream text-sm hover:text-gold-500 transition-colors">
                    info@dnorebrands.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <FiMapPin size={13} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-1">Location</p>
                  <p className="text-cream text-sm">Bangalore, India</p>
                </div>
              </div>
            </div>

            <div className="gold-line" />

            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: FaFacebook, href: 'https://facebook.com/dnorebrands' },
                  { icon: FaInstagram, href: 'https://instagram.com/dnorebrands' },
                  { icon: FaYoutube, href: 'https://youtube.com/@DNoreBrands' },
                ].map(({ icon: Icon, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 border border-dark-300 flex items-center justify-center text-cream/50 hover:border-gold-500 hover:text-gold-500 transition-all"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="md:col-span-3 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-1.5">
                  Name <span className="text-gold-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-dark-600 border border-dark-300 text-cream px-4 py-3 text-sm outline-none focus:border-gold-500 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-1.5">
                  Email <span className="text-gold-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-dark-600 border border-dark-300 text-cream px-4 py-3 text-sm outline-none focus:border-gold-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-1.5">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full bg-dark-600 border border-dark-300 text-cream px-4 py-3 text-sm outline-none focus:border-gold-500 transition-colors"
                placeholder="Order enquiry, feedback..."
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-cream/40 mb-1.5">
                Message <span className="text-gold-500">*</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={6}
                className="w-full bg-dark-600 border border-dark-300 text-cream px-4 py-3 text-sm outline-none focus:border-gold-500 transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>

            <button type="submit" className="btn-gold flex items-center gap-2 w-full justify-center">
              <FiSend size={14} />
              Send Message
            </button>

            {sent && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gold-500 text-sm"
              >
                ✓ Message received. We'll be in touch shortly.
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </div>
  )
}
