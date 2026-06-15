import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

const EMPTY = { name: '', description: '', price: '', original_price: '', category: 'Chicken', image_emoji: '🥩', weight: '', badge: '', in_stock: true }
const CATS = ['Chicken', 'Mutton', 'Beef', 'Fish', 'Ready to Cook', 'Eggs']
const BADGES = ['', 'BESTSELLER', '20% OFF', 'FRESH', 'NEW', 'TOP PICK']

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const fetch = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
  }
  useEffect(() => { fetch() }, [])

  const openAdd = () => { setForm(EMPTY); setEditing(null); setModal(true) }
  const openEdit = (p) => { setForm({ ...p, price: String(p.price), original_price: String(p.original_price || '') }); setEditing(p.id); setModal(true) }

  const save = async () => {
    if (!form.name || !form.price) return toast.error('Name and price required')
    setLoading(true)
    const payload = { ...form, price: Number(form.price), original_price: form.original_price ? Number(form.original_price) : null }
    const { error } = editing
      ? await supabase.from('products').update(payload).eq('id', editing)
      : await supabase.from('products').insert(payload)
    if (error) { toast.error(error.message); setLoading(false); return }
    toast.success(editing ? 'Product updated!' : 'Product added!')
    setModal(false); setLoading(false); fetch()
  }

  const toggleStock = async (id, val) => {
    await supabase.from('products').update({ in_stock: val }).eq('id', id)
    toast.success(val ? 'Marked In Stock' : 'Marked Out of Stock')
    fetch()
  }

  const del = async (id) => {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    toast.success('Product deleted'); fetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-white">Products</h1>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-brand-700 hover:bg-brand-600 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-4xl">{p.image_emoji}</div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-sm truncate">{p.name}</h3>
                <p className="text-zinc-500 text-xs">{p.category} · {p.weight}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-white font-black">₹{p.price}</span>
                {p.original_price && <span className="text-zinc-600 text-xs line-through ml-1">₹{p.original_price}</span>}
              </div>
              <button onClick={() => toggleStock(p.id, !p.in_stock)}
                className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-colors ${
                  p.in_stock ? 'bg-green-900/40 text-green-400 border-green-800' : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                }`}>
                {p.in_stock ? '✓ In Stock' : '✗ Out of Stock'}
              </button>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(p)}
                className="flex-1 flex items-center justify-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold py-2 rounded-xl transition-colors">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => del(p.id)}
                className="flex items-center justify-center gap-1.5 bg-red-900/40 hover:bg-red-800/60 text-red-400 text-xs font-bold px-3 py-2 rounded-xl transition-colors">
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-5 border-b border-zinc-800 sticky top-0 bg-zinc-900">
                <h2 className="text-white font-black">{editing ? 'Edit Product' : 'Add Product'}</h2>
                <button onClick={() => setModal(false)} className="text-zinc-500 hover:text-white"><X size={18} /></button>
              </div>
              <div className="p-5 flex flex-col gap-4">
                {[
                  { label: 'Product Name *', key: 'name', ph: 'Chicken Curry Cut' },
                  { label: 'Emoji Icon', key: 'image_emoji', ph: '🍗' },
                  { label: 'Weight/Quantity', key: 'weight', ph: '500g' },
                  { label: 'Price (₹) *', key: 'price', ph: '189', type: 'number' },
                  { label: 'Original Price (₹)', key: 'original_price', ph: '220', type: 'number' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">{f.label}</label>
                    <input value={form[f.key]} onChange={e => set(f.key, e.target.value)}
                      placeholder={f.ph} type={f.type || 'text'} className="input" />
                  </div>
                ))}
                <div>
                  <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Category</label>
                  <select value={form.category} onChange={e => set('category', e.target.value)} className="input">
                    {CATS.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Badge</label>
                  <select value={form.badge} onChange={e => set('badge', e.target.value)} className="input">
                    {BADGES.map(b => <option key={b} value={b}>{b || 'None'}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Description</label>
                  <textarea value={form.description} onChange={e => set('description', e.target.value)}
                    rows={2} className="input resize-none" placeholder="Short product description..." />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <div onClick={() => set('in_stock', !form.in_stock)}
                    className={`w-10 h-5 rounded-full transition-colors ${form.in_stock ? 'bg-green-600' : 'bg-zinc-700'} relative`}>
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${form.in_stock ? 'left-5' : 'left-0.5'}`} />
                  </div>
                  <span className="text-zinc-300 text-sm font-semibold">In Stock</span>
                </label>
                <button onClick={save} disabled={loading}
                  className="w-full bg-brand-700 hover:bg-brand-600 text-white font-black py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                  {loading ? '...' : <><Check size={16} /> {editing ? 'Save Changes' : 'Add Product'}</>}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
