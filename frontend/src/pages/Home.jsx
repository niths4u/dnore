import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiArrowRight, FiTruck, FiRefreshCw, FiHeadphones } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import CountdownTimer from '../components/CountdownTimer'
import { products } from '../data/products'

function FadeSection({ children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const [quickView, setQuickView] = useState(null)

  return (
    <div className="bg-dark-800">
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_00_31-AM.png"
            alt="D'Noré Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/90 via-dark-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-dark-900/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="max-w-xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="section-subtitle mb-5"
            >
              New Collection 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-serif text-5xl md:text-7xl text-cream leading-[1.05]"
            >
              Luxury
              <span className="block text-gradient-gold italic">Perfumes</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="text-cream/60 mt-6 leading-relaxed text-base max-w-sm"
            >
              Crafted for those who appreciate quiet luxury — timeless sophistication with lasting impressions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <Link to="/shop" className="btn-gold">
                Shop Collection
              </Link>
              <Link to="/about" className="btn-outline">
                Our Story
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.7 }}
              className="flex items-center gap-6 mt-10"
            >
              <div className="text-center">
                <div className="font-serif text-2xl text-gold-500">100%</div>
                <div className="text-cream/40 text-[10px] tracking-widest uppercase">Pure</div>
              </div>
              <div className="w-px h-8 bg-dark-300" />
              <div className="text-center">
                <div className="font-serif text-2xl text-gold-500">24h+</div>
                <div className="text-cream/40 text-[10px] tracking-widest uppercase">Longevity</div>
              </div>
              <div className="w-px h-8 bg-dark-300" />
              <div className="text-center">
                <div className="font-serif text-2xl text-gold-500">4</div>
                <div className="text-cream/40 text-[10px] tracking-widest uppercase">Fragrances</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-cream/30 text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-8 bg-gradient-to-b from-gold-500 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── CATEGORY SPLIT ── */}
      <FadeSection>
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
          <p className="section-subtitle text-center mb-3">Discover Your Scent</p>
          <h2 className="section-title text-center mb-12">Shop by Collection</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: 'For Him', sub: 'Bold · Refined · Timeless', path: '/men', img: 'https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_05_36-AM.png' },
              { label: 'For Her', sub: 'Sensual · Elegant · Unforgettable', path: '/women', img: 'https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_00_31-AM.png' },
            ].map(item => (
              <Link key={item.label} to={item.path} className="group relative aspect-[4/3] overflow-hidden block">
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-dark-900/50 group-hover:bg-dark-900/40 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <p className="text-gold-500 text-[10px] tracking-[0.3em] uppercase mb-2">{item.sub}</p>
                  <h3 className="font-serif text-4xl md:text-5xl text-cream">{item.label}</h3>
                  <div className="flex items-center gap-2 mt-4 text-cream/70 text-xs tracking-widest uppercase group-hover:text-gold-500 transition-colors">
                    <span>Explore</span>
                    <FiArrowRight size={12} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </FadeSection>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-16 px-4 md:px-8 bg-dark-900">
        <div className="max-w-7xl mx-auto">
          <FadeSection className="text-center mb-12">
            <p className="section-subtitle mb-3">Handcrafted Luxury</p>
            <h2 className="section-title">New Arrivals</h2>
            <div className="gold-line w-24 mx-auto mt-4" />
          </FadeSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
            ))}
          </div>

          <FadeSection className="text-center mt-10">
            <Link to="/shop" className="btn-outline inline-block">
              View All Products
            </Link>
          </FadeSection>
        </div>
      </section>

      {/* ── BRAND STORY STRIP ── */}
      <FadeSection>
        <section className="relative py-24 px-4 md:px-8 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-10-2026-08_54_11-PM.png"
              alt="D'Noré Story"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-dark-900/75" />
          </div>
          <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <p className="section-subtitle mb-4">Our Philosophy</p>
              <h2 className="font-serif text-4xl md:text-5xl text-cream leading-snug">
                Best Minimal<br />
                <span className="text-gradient-gold italic">Collection</span>
              </h2>
              <p className="text-cream/60 mt-5 leading-relaxed">
                We believe in intentionality over trends. Each D'Noré fragrance is composed to evoke emotion, create presence, and endure — long after the moment has passed.
              </p>
              <Link to="/about" className="btn-outline inline-block mt-7">
                Our Story
              </Link>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 border border-gold-500/20 rotate-6 absolute inset-0" />
                <img
                  src="https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_01_06-AM-300x300.png"
                  alt="D'Noré Nocté"
                  className="w-64 h-64 object-cover relative z-10"
                />
                <div className="absolute -bottom-4 -right-4 bg-gold-500 text-dark-900 px-4 py-2 text-xs font-bold tracking-widest uppercase z-20">
                  New Arrival
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      {/* ── SALE COUNTDOWN ── */}
      <FadeSection>
        <section className="py-20 px-4 md:px-8 bg-dark-700">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden border border-gold-500/20 p-8 md:p-12">
              <div className="shimmer-gold absolute inset-0" />
              <div className="relative text-center">
                <p className="section-subtitle mb-3">Limited Time</p>
                <h2 className="font-serif text-4xl md:text-5xl text-cream mb-2">
                  Happy Summer Sale!!
                </h2>
                <p className="text-cream/50 mb-8">Top sale of the week — offer ends in</p>
                <div className="flex justify-center mb-8">
                  <CountdownTimer />
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/shop" className="btn-gold">
                    Shop Sale Now
                  </Link>
                  <p className="text-cream/40 text-sm">
                    All fragrances from <span className="line-through text-cream/30">₹1,899</span>{' '}
                    <span className="text-gold-500 font-semibold">₹1,499</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeSection>

      {/* ── SERVICES ── */}
      <FadeSection>
        <section className="py-16 px-4 md:px-8 border-t border-dark-400">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FiTruck, title: 'Free Shipping', desc: 'On all orders above ₹2,000. Delivered to your doorstep.' },
              { icon: FiHeadphones, title: '24/7 Support', desc: 'Our team is always here to assist you.' },
              { icon: FiRefreshCw, title: '10-Day Returns', desc: 'Not happy? Return or exchange within 10 days.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 border border-gold-500/30 flex items-center justify-center mb-4 group-hover:border-gold-500 group-hover:bg-gold-500/10 transition-all">
                  <Icon size={20} className="text-gold-500" />
                </div>
                <h3 className="font-serif text-lg text-cream mb-2">{title}</h3>
                <p className="text-cream/40 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      </FadeSection>

      {/* ── TAGLINE MARQUEE ── */}
      <div className="border-y border-dark-400 py-4 overflow-hidden">
        <div className="marquee-wrapper">
          <div className="marquee-inner text-dark-500 font-serif text-4xl">
            {Array(6).fill('Stand Out • Be D\'Noré &nbsp;&nbsp;').join('')}
          </div>
        </div>
      </div>
    </div>
  )
}
