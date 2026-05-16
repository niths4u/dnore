import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { FiTruck, FiRefreshCw, FiHeadphones, FiShield } from 'react-icons/fi'

function FadeSection({ children, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <div className="min-h-screen bg-dark-800 pt-24">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_00_31-AM.png"
            alt="About D'Noré"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-dark-900/75" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="section-subtitle mb-4">Our Story</p>
            <h1 className="font-serif text-5xl md:text-7xl text-cream leading-tight">
              About<br />
              <span className="text-gradient-gold italic">D'Noré</span>
            </h1>
            <div className="gold-line w-24 mt-6" />
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <FadeSection>
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-subtitle mb-4">Who We Are</p>
              <h2 className="font-serif text-3xl md:text-4xl text-cream leading-snug mb-6">
                A Premium Fragrance House Born from Passion
              </h2>
              <p className="text-cream/60 leading-relaxed mb-4">
                D'Noré Fragrances is a premium perfume house under DNORE BRANDS LLP, founded with a singular vision: to craft fragrances that are experienced emotionally, not just worn superficially.
              </p>
              <p className="text-cream/60 leading-relaxed mb-4">
                Based in Bangalore, we believe that the right scent is more than a product — it is a statement of who you are. Each fragrance in our collection is a composition of carefully selected ingredients, blended to create something timeless.
              </p>
              <p className="text-cream/60 leading-relaxed">
                We prioritize quality, safety, and comfort, avoiding harsh substances to deliver a luxurious experience that is as kind to your skin as it is unforgettable in the air.
              </p>
            </div>
            <div className="relative">
              <div className="w-full aspect-square max-w-sm mx-auto relative">
                <div className="absolute inset-0 border border-gold-500/20 rotate-3" />
                <img
                  src="https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-10-2026-08_54_11-PM.png"
                  alt="D'Noré Oud Luxe"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      {/* Values */}
      <FadeSection>
        <section className="bg-dark-900 py-20 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <p className="section-subtitle text-center mb-3">What We Stand For</p>
            <h2 className="section-title text-center mb-12">Our Core Values</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { num: '01', title: 'Intentionality', text: 'Every note is placed with purpose. We compose, not formulate — the result is fragrance as art.' },
                { num: '02', title: 'Refinement', text: 'We choose quality over quantity. Four impeccable fragrances, each more extraordinary than the last.' },
                { num: '03', title: 'Confidence', text: 'D\'Noré is for those who need no introduction. Our scents speak — powerfully, and with grace.' },
              ].map(v => (
                <div key={v.num} className="border border-dark-400 p-8 hover:border-gold-500/30 transition-colors">
                  <div className="text-gold-600/50 font-mono text-sm mb-4">{v.num}</div>
                  <h3 className="font-serif text-xl text-cream mb-3">{v.title}</h3>
                  <p className="text-cream/50 text-sm leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeSection>

      {/* Tagline + CTA */}
      <FadeSection>
        <section className="py-24 px-4 md:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="gold-line mb-8 w-24 mx-auto" />
            <blockquote className="font-serif text-3xl md:text-4xl text-cream italic leading-snug">
              "D'Noré is crafted for those who leave an impression before they speak."
            </blockquote>
            <div className="gold-line mt-8 mb-10 w-24 mx-auto" />
            <Link to="/shop" className="btn-gold inline-block">
              Explore the Collection
            </Link>
          </div>
        </section>
      </FadeSection>

      {/* Services */}
      <section className="border-t border-dark-400 py-16 px-4 md:px-8 bg-dark-900">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: FiTruck, title: 'Free Shipping', desc: 'Orders above ₹2,000' },
            { icon: FiHeadphones, title: '24/7 Support', desc: 'Always here for you' },
            { icon: FiRefreshCw, title: '10-Day Returns', desc: 'Hassle-free exchanges' },
            { icon: FiShield, title: 'Authentic', desc: '100% genuine products' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <Icon size={20} className="text-gold-500 mb-3" />
              <h4 className="font-sans font-semibold text-cream text-sm">{title}</h4>
              <p className="text-cream/40 text-xs mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
