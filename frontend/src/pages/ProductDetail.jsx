import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiShoppingBag, FiHeart, FiArrowLeft, FiMinus, FiPlus } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { getProductById, products, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addItem, wishlist, toggleWishlist } = useCart()
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('notes')
  const [quickView, setQuickView] = useState(null)

  if (!product) {
    return (
      <div className="min-h-screen bg-dark-800 pt-32 flex flex-col items-center justify-center gap-4">
        <p className="font-serif text-2xl text-cream/60">Product not found</p>
        <Link to="/shop" className="btn-outline">Back to Shop</Link>
      </div>
    )
  }

  const isWishlisted = wishlist.includes(product.id)
  const related = products.filter(p => p.id !== product.id).slice(0, 3)
  const discount = Math.round((1 - product.salePrice / product.originalPrice) * 100)

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    toast.success(`${qty}× ${product.name} added to cart`, {
      style: { background: '#111', color: '#f5f0e8', border: '1px solid #c9a84c33' },
      iconTheme: { primary: '#c9a84c', secondary: '#111' },
    })
  }

  return (
    <div className="min-h-screen bg-dark-800 pt-24">
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cream/40 text-xs tracking-widest uppercase hover:text-gold-500 transition-colors mb-8"
        >
          <FiArrowLeft size={12} /> Back
        </button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-square bg-dark-700 relative overflow-hidden">
              <img
                src={product.heroImage || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="bg-gold-500 text-dark-900 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">New</span>
                )}
                <span className="bg-red-900/80 text-red-300 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">-{discount}%</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {[product.image, product.image, product.image, product.image].map((src, i) => (
                <div key={i} className="aspect-square bg-dark-700 overflow-hidden cursor-pointer border border-transparent hover:border-gold-500 transition-colors">
                  <img src={src} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-subtitle mb-3">{product.subtitle} · {product.type}</p>
            <h1 className="font-serif text-4xl md:text-5xl text-cream leading-tight">{product.name}</h1>

            <div className="flex items-baseline gap-4 mt-4">
              <span className="font-serif text-3xl text-gold-500">{formatPrice(product.salePrice)}</span>
              <span className="text-cream/30 text-lg line-through">{formatPrice(product.originalPrice)}</span>
              <span className="bg-red-900/40 text-red-300 text-xs px-2 py-0.5">Save {discount}%</span>
            </div>

            <div className="gold-line my-6" />

            <p className="text-cream/60 leading-relaxed">{product.description}</p>

            {/* Tabs */}
            <div className="mt-6 border-b border-dark-400">
              <div className="flex gap-6">
                {['notes', 'details'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-xs tracking-[0.2em] uppercase transition-colors capitalize ${
                      activeTab === tab ? 'text-gold-500 border-b-2 border-gold-500 -mb-px' : 'text-cream/40 hover:text-cream/70'
                    }`}
                  >
                    {tab === 'notes' ? 'Fragrance Notes' : 'Details'}
                  </button>
                ))}
              </div>
            </div>

            <div className="py-5">
              {activeTab === 'notes' ? (
                <div className="space-y-3">
                  {[['Top Notes', product.notes.top], ['Heart Notes', product.notes.heart], ['Base Notes', product.notes.base]].map(([label, notes]) => (
                    <div key={label} className="flex gap-4">
                      <span className="text-[10px] tracking-wider uppercase text-gold-600 w-24 flex-shrink-0 pt-0.5">{label}</span>
                      <span className="text-cream/60 text-sm">{notes.join(' · ')}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2 text-sm text-cream/60">
                  <p><span className="text-cream/40 text-xs uppercase tracking-wider">Volume:</span> {product.size}</p>
                  <p><span className="text-cream/40 text-xs uppercase tracking-wider">Concentration:</span> {product.type}</p>
                  <p><span className="text-cream/40 text-xs uppercase tracking-wider">Collection:</span> {product.subtitle}</p>
                  <p><span className="text-cream/40 text-xs uppercase tracking-wider">Brand:</span> D'Noré Brands</p>
                </div>
              )}
            </div>

            {/* Qty + Add to cart */}
            <div className="flex items-stretch gap-3 mt-6">
              <div className="flex items-center border border-dark-300">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-12 flex items-center justify-center text-cream/60 hover:text-gold-500 transition-colors">
                  <FiMinus size={12} />
                </button>
                <span className="w-8 text-center text-cream tabular-nums">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="w-10 h-12 flex items-center justify-center text-cream/60 hover:text-gold-500 transition-colors">
                  <FiPlus size={12} />
                </button>
              </div>
              <button onClick={handleAdd} className="btn-gold flex-1 flex items-center justify-center gap-2">
                <FiShoppingBag size={14} />
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 border flex items-center justify-center transition-all ${
                  isWishlisted ? 'bg-gold-500 border-gold-500 text-dark-900' : 'border-dark-300 text-cream/60 hover:border-gold-500 hover:text-gold-500'
                }`}
              >
                <FiHeart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="flex flex-wrap gap-1 mt-5">
              {product.tags.map(tag => (
                <span key={tag} className="text-[9px] tracking-wider uppercase text-cream/40 border border-dark-300 px-2 py-0.5">{tag}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related */}
        <div className="mt-20">
          <div className="gold-line mb-10" />
          <h2 className="font-serif text-2xl text-cream mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {related.map(p => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
