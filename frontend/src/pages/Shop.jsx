import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { products } from '../data/products'

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'unisex', label: 'Unisex' },
]

const SORTS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A-Z' },
]

export default function Shop() {
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')
  const [search, setSearch] = useState('')
  const [quickView, setQuickView] = useState(null)

  const filtered = useMemo(() => {
    let list = products
    if (category !== 'all') list = list.filter(p => p.category === category)
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      )
    }
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.salePrice - b.salePrice)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.salePrice - a.salePrice)
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [category, sort, search])

  return (
    <div className="min-h-screen bg-dark-800 pt-24">
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />

      {/* Hero banner */}
      <div className="relative py-16 px-4 md:px-8 overflow-hidden border-b border-dark-400">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-800" />
        <div className="relative max-w-7xl mx-auto text-center">
          <p className="section-subtitle mb-3">D'Noré Fragrances</p>
          <h1 className="font-serif text-4xl md:text-6xl text-cream">The Collection</h1>
          <div className="gold-line w-24 mx-auto mt-4" />
          <p className="text-cream/50 mt-4 text-sm">Extrait de Parfum — 100ml</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        {/* Filters bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Category tabs */}
          <div className="flex gap-1">
            {CATEGORIES.map(c => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`px-4 py-2 text-xs tracking-widest uppercase transition-all ${
                  category === c.value
                    ? 'bg-gold-500 text-dark-900 font-semibold'
                    : 'border border-dark-300 text-cream/60 hover:border-gold-500 hover:text-gold-500'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search fragrances..."
              className="flex-1 md:w-48 bg-dark-600 border border-dark-300 text-cream placeholder-cream/30 px-3 py-2 text-xs outline-none focus:border-gold-500 transition-colors"
            />

            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="bg-dark-600 border border-dark-300 text-cream/70 px-3 py-2 text-xs outline-none focus:border-gold-500 transition-colors"
            >
              {SORTS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="text-cream/30 text-xs tracking-wider mb-6">
          Showing {filtered.length} of {products.length} fragrances
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-cream/40">No fragrances found</p>
            <button onClick={() => { setSearch(''); setCategory('all') }} className="btn-outline mt-6 text-xs">
              Clear Filters
            </button>
          </div>
        ) : (
          <motion.div
            key={`${category}-${sort}-${search}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
