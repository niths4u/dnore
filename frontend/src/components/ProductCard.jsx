import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiHeart, FiEye, FiShoppingBag } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function ProductCard({ product, onQuickView }) {
  const { addItem, wishlist, toggleWishlist } = useCart()
  const [imgLoaded, setImgLoaded] = useState(false)
  const isWishlisted = wishlist.includes(product.id)
  const discount = Math.round((1 - product.salePrice / product.originalPrice) * 100)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addItem(product)
    toast.success(`${product.name} added to cart`, {
      style: { background: '#111', color: '#f5f0e8', border: '1px solid #c9a84c33' },
      iconTheme: { primary: '#c9a84c', secondary: '#111' },
    })
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product.id)
    toast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: isWishlisted ? '💔' : '❤️',
      style: { background: '#111', color: '#f5f0e8' },
    })
  }

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/product/${product.id}`}>
        {/* Image container */}
        <div className="relative aspect-square overflow-hidden bg-dark-600">
          {!imgLoaded && (
            <div className="absolute inset-0 shimmer-gold" />
          )}
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onLoad={() => setImgLoaded(true)}
            style={{ opacity: imgLoaded ? 1 : 0 }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-gold-500 text-dark-900 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
                New
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-dark-900/80 text-gold-500 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 border border-gold-500/30">
                Bestseller
              </span>
            )}
            <span className="bg-red-900/80 text-red-300 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5">
              -{discount}%
            </span>
          </div>

          {/* Hover actions */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-dark-900/50 flex items-center justify-center gap-3"
          >
            <button
              onClick={handleWishlist}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                isWishlisted ? 'bg-gold-500 border-gold-500 text-dark-900' : 'border-cream/50 text-cream hover:border-gold-500 hover:text-gold-500'
              }`}
            >
              <FiHeart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); onQuickView(product) }}
              className="w-10 h-10 rounded-full border border-cream/50 text-cream flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-all"
            >
              <FiEye size={14} />
            </button>
            <button
              onClick={handleAddToCart}
              className="w-10 h-10 rounded-full bg-gold-500 text-dark-900 flex items-center justify-center hover:bg-gold-400 transition-all"
            >
              <FiShoppingBag size={14} />
            </button>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-cream/40 text-[10px] tracking-[0.2em] uppercase mb-1">{product.subtitle} • {product.type}</p>
          <h3 className="font-serif text-lg text-cream leading-snug group-hover:text-gold-400 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-gold-500 font-semibold">{formatPrice(product.salePrice)}</span>
            <span className="text-cream/30 text-sm line-through">{formatPrice(product.originalPrice)}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-3">
            {product.tags.map(tag => (
              <span key={tag} className="text-[9px] tracking-wider uppercase text-cream/40 border border-dark-300 px-2 py-0.5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
