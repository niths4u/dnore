import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiShoppingBag, FiHeart } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function QuickViewModal({ product, onClose }) {
  const { addItem, wishlist, toggleWishlist } = useCart()
  const isWishlisted = product && wishlist.includes(product.id)

  const handleAdd = () => {
    addItem(product)
    toast.success(`${product.name} added to cart`, {
      style: { background: '#111', color: '#f5f0e8', border: '1px solid #c9a84c33' },
      iconTheme: { primary: '#c9a84c', secondary: '#111' },
    })
    onClose()
  }

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[780px] md:max-h-[90vh] bg-dark-700 z-50 overflow-y-auto shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 text-cream/50 hover:text-gold-500 transition-colors"
            >
              <FiX size={22} />
            </button>

            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="md:w-2/5 bg-dark-600 aspect-square md:aspect-auto flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex-1 p-6 md:p-8 flex flex-col">
                <p className="section-subtitle mb-3">{product.subtitle} — {product.type}</p>
                <h2 className="font-serif text-2xl md:text-3xl text-cream">{product.name}</h2>

                <div className="flex items-baseline gap-3 mt-3">
                  <span className="text-gold-500 text-2xl font-semibold">{formatPrice(product.salePrice)}</span>
                  <span className="text-cream/30 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="bg-red-900/50 text-red-300 text-xs px-2 py-0.5">
                    Save {Math.round((1 - product.salePrice / product.originalPrice) * 100)}%
                  </span>
                </div>

                <div className="gold-line my-4" />

                <p className="text-cream/60 text-sm leading-relaxed">{product.description}</p>

                {/* Notes */}
                <div className="mt-5 space-y-3">
                  {[['Top Notes', product.notes.top], ['Heart Notes', product.notes.heart], ['Base Notes', product.notes.base]].map(([label, notes]) => (
                    <div key={label} className="flex gap-3">
                      <span className="text-[10px] tracking-wider uppercase text-gold-600 w-20 flex-shrink-0 pt-0.5">{label}</span>
                      <span className="text-cream/60 text-sm">{notes.join(' · ')}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={handleAdd} className="btn-gold flex-1 flex items-center justify-center gap-2">
                    <FiShoppingBag size={14} />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`w-12 h-12 border flex items-center justify-center transition-all ${
                      isWishlisted ? 'bg-gold-500 border-gold-500 text-dark-900' : 'border-dark-300 text-cream/60 hover:border-gold-500 hover:text-gold-500'
                    }`}
                  >
                    <FiHeart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="text-center text-gold-500 text-xs tracking-widest uppercase mt-4 hover:text-gold-400 transition-colors"
                >
                  View Full Details →
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
