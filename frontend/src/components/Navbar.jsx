import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiShoppingBag, FiMenu, FiX, FiHeart } from 'react-icons/fi'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Men', path: '/men' },
  { label: 'Women', path: '/women' },
  { label: 'Shop', path: '/shop' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count, setIsOpen, wishlist } = useCart()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location.pathname])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-dark-800/95 backdrop-luxury shadow-lg shadow-black/50' : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Top ticker */}
        <div className="bg-gold-500 text-dark-900 text-[10px] tracking-[0.25em] uppercase font-semibold py-1.5 overflow-hidden">
          <div className="marquee-wrapper">
            <div className="marquee-inner">
              {Array(8).fill('✦ Free Shipping on orders above ₹2000 &nbsp; ✦ 10-Day Returns &nbsp; ✦ 24/7 Support &nbsp; ✦ Extrait de Parfum — Long Lasting &nbsp;').join('')}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Social icons (desktop) */}
            <div className="hidden md:flex items-center gap-4">
              <a href="https://facebook.com/dnorebrands" target="_blank" rel="noreferrer" className="text-cream/50 hover:text-gold-500 transition-colors">
                <FaFacebook size={14} />
              </a>
              <a href="https://instagram.com/dnorebrands" target="_blank" rel="noreferrer" className="text-cream/50 hover:text-gold-500 transition-colors">
                <FaInstagram size={14} />
              </a>
              <a href="https://youtube.com/@DNoreBrands" target="_blank" rel="noreferrer" className="text-cream/50 hover:text-gold-500 transition-colors">
                <FaYoutube size={14} />
              </a>
            </div>

            {/* Logo */}
            <Link to="/" className="flex-1 md:flex-none flex justify-center md:justify-start">
              <img
                src="https://dnorebrands.com/wp-content/uploads/2026/05/Dnore-Header-Logo.png"
                alt="D'Noré"
                className="h-10 md:h-12 object-contain filter brightness-0 invert"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${location.pathname === link.path ? 'text-gold-500' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <Link to="/shop" className="relative text-cream/70 hover:text-gold-500 transition-colors hidden md:block">
                <FiHeart size={18} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-dark-900 text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setIsOpen(true)}
                className="relative text-cream/70 hover:text-gold-500 transition-colors"
              >
                <FiShoppingBag size={20} />
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 bg-gold-500 text-dark-900 text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen(v => !v)}
                className="md:hidden text-cream/70 hover:text-gold-500 transition-colors"
              >
                {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-0 z-40 bg-dark-800 flex flex-col pt-28 px-8"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.path}
                    className={`font-serif text-3xl ${location.pathname === link.path ? 'text-gold-500' : 'text-cream/80'}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center gap-5 mt-12">
              <a href="https://facebook.com/dnorebrands" target="_blank" rel="noreferrer" className="text-cream/50 hover:text-gold-500">
                <FaFacebook size={18} />
              </a>
              <a href="https://instagram.com/dnorebrands" target="_blank" rel="noreferrer" className="text-cream/50 hover:text-gold-500">
                <FaInstagram size={18} />
              </a>
              <a href="https://youtube.com/@DNoreBrands" target="_blank" rel="noreferrer" className="text-cream/50 hover:text-gold-500">
                <FaYoutube size={18} />
              </a>
            </div>

            <p className="mt-auto mb-12 text-cream/30 font-mono text-xs tracking-widest">
              Stand Out • Be D'Noré
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
