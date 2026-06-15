import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, removeItem, updateQty, total, deliveryFee } = useCart()

  if (items.length === 0) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="text-2xl font-black text-white mb-2">Your cart is empty</h2>
        <p className="text-zinc-500 mb-6">Add some fresh halal meat to get started!</p>
        <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
          <ShoppingBag size={16} /> Browse Products
        </Link>
      </motion.div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-white mb-8">My Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <AnimatePresence>
            {items.map(item => (
              <motion.div key={item.id}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-16 h-16 bg-zinc-800 rounded-xl flex items-center justify-center text-3xl shrink-0">
                  {item.image_emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm truncate">{item.name}</h3>
                  <p className="text-zinc-500 text-xs">{item.weight}</p>
                  <p className="text-brand-400 font-black text-base mt-0.5">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2 bg-zinc-800 rounded-xl px-2 py-1.5">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}
                    className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white">
                    <Minus size={13} />
                  </button>
                  <span className="text-white font-bold text-sm w-5 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-6 h-6 flex items-center justify-center text-zinc-400 hover:text-white">
                    <Plus size={13} />
                  </button>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-white font-black">₹{item.price * item.qty}</p>
                  <button onClick={() => removeItem(item.id)} className="text-zinc-600 hover:text-red-500 mt-1 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-fit sticky top-20">
          <h2 className="text-white font-black text-lg mb-5">Order Summary</h2>
          <div className="flex flex-col gap-3 mb-5">
            <div className="flex justify-between text-sm"><span className="text-zinc-400">Subtotal</span><span className="text-white font-bold">₹{total}</span></div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Delivery</span>
              <span className={deliveryFee === 0 ? 'text-green-400 font-bold' : 'text-white font-bold'}>
                {deliveryFee === 0 ? 'FREE 🎉' : `₹${deliveryFee}`}
              </span>
            </div>
            {deliveryFee > 0 && (
              <p className="text-zinc-600 text-xs">Add ₹{499 - total} more for free delivery</p>
            )}
            <div className="border-t border-zinc-800 pt-3 flex justify-between">
              <span className="text-white font-black">Total</span>
              <span className="text-brand-400 font-black text-xl">₹{total + deliveryFee}</span>
            </div>
          </div>
          <div className="bg-green-900/20 border border-green-800/40 rounded-xl p-3 mb-5">
            <p className="text-green-400 text-xs font-semibold">
              ☪️ All products are 100% Halal Certified
            </p>
          </div>
          <Link to="/checkout"
            className="flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-600 text-white font-black py-4 rounded-2xl transition-colors w-full">
            Proceed to Checkout <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
