import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/shop/ProductCard'

const CATS = ['All', 'Chicken', 'Mutton', 'Beef', 'Fish', 'Ready to Cook', 'Eggs']

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const activeCat = searchParams.get('cat') || 'All'

  useEffect(() => {
    setLoading(true)
    let q = supabase.from('products').select('*').eq('in_stock', true)
    if (activeCat !== 'All') q = q.eq('category', activeCat)
    q.then(({ data }) => { setProducts(data || []); setLoading(false) })
  }, [activeCat])

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-black text-white mb-1">Our Products</h1>
        <p className="text-zinc-500">Fresh halal meat — slaughtered as per Islamic Sharia</p>
      </motion.div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 mb-6">
        <Search size={18} className="text-zinc-500 shrink-0" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search chicken, mutton, beef..."
          className="bg-transparent text-white placeholder-zinc-600 flex-1 outline-none text-sm" />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
        {CATS.map(cat => (
          <motion.button key={cat} whileTap={{ scale: 0.95 }}
            onClick={() => setSearchParams(cat === 'All' ? {} : { cat })}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
              activeCat === cat || (cat === 'All' && !searchParams.get('cat'))
                ? 'bg-brand-700 text-white'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
            }`}>
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-zinc-900 rounded-2xl h-64 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-zinc-500">
          <div className="text-5xl mb-4">🥩</div>
          <p className="font-bold text-white mb-1">No products found</p>
          <p className="text-sm">Try a different category</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
