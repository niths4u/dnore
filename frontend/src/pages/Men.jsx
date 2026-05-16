import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { products } from '../data/products'

const menProducts = products.filter(p => p.category === 'men' || p.category === 'unisex')

export default function Men() {
  const [quickView, setQuickView] = useState(null)

  return (
    <div className="min-h-screen bg-dark-800 pt-24">
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />

      {/* Hero */}
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://dnorebrands.com/wp-content/uploads/2026/05/ChatGPT-Image-May-9-2026-11_05_36-AM.png"
            alt="Men's Collection"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pb-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-subtitle mb-3">D'Noré</p>
            <h1 className="font-serif text-5xl md:text-7xl text-cream">For Him</h1>
            <p className="text-cream/50 mt-3 max-w-md">Bold, warm, and effortlessly refined. Fragrances crafted for the man who commands presence.</p>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl text-cream">Men's & Unisex Collection</h2>
          <Link to="/shop" className="text-gold-500 text-xs tracking-widest uppercase hover:text-gold-400 transition-colors">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {menProducts.map(p => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
          ))}
        </div>
      </section>

      {/* Note pyramids */}
      <section className="bg-dark-900 py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="section-subtitle mb-3">Crafted With Intention</p>
          <h2 className="section-title mb-4">Signature Notes for Men</h2>
          <p className="text-cream/50 max-w-xl mx-auto text-sm leading-relaxed">
            Our men's fragrances are built on a foundation of woods, resins, and spices — complex, evolving, and deeply personal.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {['Oud', 'Cedarwood', 'Vetiver', 'Tobacco', 'Leather', 'Oakmoss', 'Ambergris', 'Cardamom'].map(note => (
              <span key={note} className="border border-gold-500/30 text-gold-500 text-xs tracking-widest uppercase px-4 py-2">
                {note}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
