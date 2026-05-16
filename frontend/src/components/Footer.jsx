import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'
import { FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi'
import toast from 'react-hot-toast'

const links = {
  Shop: [
    { label: 'All Products', path: '/shop' },
    { label: 'For Men', path: '/men' },
    { label: 'For Women', path: '/women' },
    { label: 'Unisex', path: '/shop' },
  ],
  Info: [
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Privacy Policy', path: '/contact' },
    { label: 'Return Policy', path: '/contact' },
  ],
}

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email) return
    toast.success('Welcome to D\'Noré! 🌟', {
      style: { background: '#111', color: '#f5f0e8', border: '1px solid #c9a84c33' },
    })
    setEmail('')
  }

  return (
    <footer className="bg-dark-900 border-t border-dark-400">
      {/* Newsletter band */}
      <div className="border-b border-dark-400 py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="section-subtitle mb-2">Stay Connected</p>
            <h3 className="font-serif text-2xl md:text-3xl text-cream">
              Subscribe for exclusive offers
            </h3>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full max-w-sm">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-dark-600 border border-dark-300 text-cream placeholder-cream/30 px-4 py-3 text-sm outline-none focus:border-gold-500 transition-colors"
            />
            <button type="submit" className="bg-gold-500 text-dark-900 px-4 hover:bg-gold-400 transition-colors">
              <FiArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <img
              src="https://dnorebrands.com/wp-content/uploads/2026/05/Dnore-Header-Logo.png"
              alt="D'Noré"
              className="h-10 object-contain filter brightness-0 invert mb-4"
            />
            <p className="text-cream/50 text-sm leading-relaxed max-w-xs">
              D'Noré is crafted for those who leave an impression before they speak.
              Luxury fragrances that feel powerful, confident, and unforgettable.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a href="https://facebook.com/dnorebrands" target="_blank" rel="noreferrer"
                className="w-8 h-8 border border-dark-300 flex items-center justify-center text-cream/50 hover:border-gold-500 hover:text-gold-500 transition-all">
                <FaFacebook size={13} />
              </a>
              <a href="https://instagram.com/dnorebrands" target="_blank" rel="noreferrer"
                className="w-8 h-8 border border-dark-300 flex items-center justify-center text-cream/50 hover:border-gold-500 hover:text-gold-500 transition-all">
                <FaInstagram size={13} />
              </a>
              <a href="https://youtube.com/@DNoreBrands" target="_blank" rel="noreferrer"
                className="w-8 h-8 border border-dark-300 flex items-center justify-center text-cream/50 hover:border-gold-500 hover:text-gold-500 transition-all">
                <FaYoutube size={13} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold-500 mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    <Link to={item.path} className="text-cream/50 text-sm hover:text-gold-500 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className="flex flex-col md:flex-row gap-4 mt-10 pt-8 border-t border-dark-400">
          <div className="flex items-center gap-2 text-cream/40 text-sm">
            <FiMail size={12} className="text-gold-600" />
            <a href="mailto:info@dnorebrands.com" className="hover:text-gold-500 transition-colors">
              info@dnorebrands.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-cream/40 text-sm">
            <FiMapPin size={12} className="text-gold-600" />
            Bangalore, India
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-400 py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-cream/30 text-xs">© 2026 D'Noré Brands. All rights reserved.</p>
          <p className="text-cream/20 text-xs font-mono tracking-widest">Stand Out • Be D'Noré</p>
        </div>
      </div>
    </footer>
  )
}
