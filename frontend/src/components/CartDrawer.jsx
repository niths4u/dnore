import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function CartDrawer() {
  const { items, total, isOpen, setIsOpen, removeItem, updateQty } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-dark-700 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-dark-400">
              <div>
                <h2 className="font-serif text-xl text-cream">Your Cart</h2>
                <p className="text-cream/40 text-xs mt-0.5">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-cream/50 hover:text-gold-500 transition-colors">
                <FiX size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <FiShoppingBag size={48} className="text-cream/20" />
                  <p className="font-serif text-xl text-cream/60">Your cart is empty</p>
                  <p className="text-cream/40 text-sm">Discover our collection of luxury fragrances</p>
                  <button onClick={() => setIsOpen(false)} className="btn-outline mt-2">
                    <Link to="/shop">Explore Collection</Link>
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="flex gap-4 bg-dark-600 p-3 rounded"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded bg-dark-500 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-sm text-cream leading-snug line-clamp-2">{item.name}</p>
                          <p className="text-gold-500 text-xs mt-1">{formatPrice(item.salePrice)}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              className="w-6 h-6 border border-dark-300 text-cream/70 hover:border-gold-500 hover:text-gold-500 flex items-center justify-center transition-colors"
                            >
                              <FiMinus size={10} />
                            </button>
                            <span className="text-cream text-sm w-5 text-center">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="w-6 h-6 border border-dark-300 text-cream/70 hover:border-gold-500 hover:text-gold-500 flex items-center justify-center transition-colors"
                            >
                              <FiPlus size={10} />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-cream/30 hover:text-red-400 transition-colors self-start mt-1"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-dark-400 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-cream/60 text-sm font-sans">Subtotal</span>
                  <span className="font-serif text-xl text-cream">{formatPrice(total)}</span>
                </div>
                {total < 2000 && (
                  <p className="text-xs text-gold-500/80">
                    Add {formatPrice(2000 - total)} more for free shipping
                  </p>
                )}
                <div className="gold-line" />
                <button className="btn-gold w-full text-center">
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center text-cream/40 text-xs tracking-widest uppercase hover:text-gold-500 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
