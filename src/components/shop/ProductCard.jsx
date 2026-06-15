import { motion } from 'framer-motion'
import { ShoppingCart, Star, Plus, Minus } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { items, addItem, updateQty } = useCart()
  const cartItem = items.find(i => i.id === product.id)

  const handleAdd = () => {
    addItem(product)
    toast.success(`${product.name} added to cart!`)
  }

  const badgeColors = {
    'BESTSELLER': 'bg-yellow-600 text-yellow-100',
    '20% OFF': 'bg-brand-700 text-white',
    'FRESH': 'bg-green-700 text-green-100',
    'NEW': 'bg-blue-700 text-blue-100',
    'TOP PICK': 'bg-purple-700 text-purple-100',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, rotateX: 2, rotateY: 2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      className="bg-zinc-900 border border-zinc-800 hover:border-brand-700 rounded-2xl overflow-hidden transition-colors duration-300 cursor-pointer group"
    >
      {/* Image */}
      <div className="relative h-40 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
        <motion.span
          className="text-6xl select-none"
          whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.4 }}
        >
          {product.image_emoji}
        </motion.span>
        {product.badge && (
          <span className={`absolute top-2 left-2 text-[10px] font-black px-2 py-0.5 rounded-md ${badgeColors[product.badge] || 'bg-brand-700 text-white'}`}>
            {product.badge}
          </span>
        )}
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 rounded-lg px-2 py-1">
          <Star size={11} className="fill-yellow-400 text-yellow-400" />
          <span className="text-white text-[10px] font-bold">4.8</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-zinc-400 text-xs mb-1 font-medium uppercase tracking-wide">{product.category}</p>
        <h3 className="text-white font-bold text-sm mb-1 leading-tight">{product.name}</h3>
        <p className="text-zinc-500 text-xs mb-3">{product.weight}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-white font-black text-lg">₹{product.price}</span>
            {product.original_price && (
              <span className="text-zinc-600 text-xs line-through ml-1.5">₹{product.original_price}</span>
            )}
            {product.original_price && (
              <span className="text-green-400 text-xs font-bold ml-1">
                {Math.round((1 - product.price / product.original_price) * 100)}% off
              </span>
            )}
          </div>

          {!cartItem ? (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleAdd}
              className="bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <ShoppingCart size={13} /> Add
            </motion.button>
          ) : (
            <div className="flex items-center gap-2 bg-zinc-800 rounded-xl px-2 py-1">
              <button onClick={() => updateQty(product.id, cartItem.qty - 1)}
                className="w-6 h-6 flex items-center justify-center text-brand-400 hover:text-white transition-colors">
                <Minus size={13} />
              </button>
              <span className="text-white font-bold text-sm w-4 text-center">{cartItem.qty}</span>
              <button onClick={() => updateQty(product.id, cartItem.qty + 1)}
                className="w-6 h-6 flex items-center justify-center text-brand-400 hover:text-white transition-colors">
                <Plus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
