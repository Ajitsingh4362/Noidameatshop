import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Clock, MessageCircle, Home } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function OrderSuccessPage() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const WHATSAPP = import.meta.env.VITE_SHOP_WHATSAPP

  useEffect(() => {
    supabase.from('orders').select('*').eq('id', orderId).single()
      .then(({ data }) => setOrder(data))
  }, [orderId])

  const waMsg = order
    ? `Assalamu Alaikum! My order #${order.order_number} is placed. Total: ₹${order.total}. Please confirm.`
    : ''

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full text-center">
        {/* Big success animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-28 h-28 bg-green-900/30 border-4 border-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={56} className="text-green-400" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="text-4xl font-black text-white mb-2">Order Placed! 🎉</h1>
          <p className="text-zinc-400 mb-2">Jazak Allah Khair! Your fresh halal meat is being prepared.</p>
          {order && (
            <span className="inline-block bg-zinc-800 text-zinc-300 text-sm font-mono px-4 py-1.5 rounded-xl mb-6">
              Order #{order.order_number}
            </span>
          )}
        </motion.div>

        {order && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-6 text-left">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-zinc-500 text-xs mb-1">Customer</p>
                <p className="text-white font-bold text-sm">{order.customer_name}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-1">Phone</p>
                <p className="text-white font-bold text-sm">{order.customer_phone}</p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-1">Payment</p>
                <p className="text-white font-bold text-sm capitalize">
                  {order.payment_method === 'cod' ? '💵 Cash on Delivery' : '✅ Paid Online'}
                </p>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-1">Total</p>
                <p className="text-brand-400 font-black text-lg">₹{order.total}</p>
              </div>
              {order.estimated_delivery_mins && (
                <div className="col-span-2 bg-green-900/20 border border-green-800/40 rounded-xl p-3 flex items-center gap-2">
                  <Clock size={16} className="text-green-400" />
                  <p className="text-green-400 text-sm font-semibold">
                    Estimated delivery: {order.estimated_delivery_mins}–{order.estimated_delivery_mins + 15} minutes
                  </p>
                </div>
              )}
            </div>

            {/* Items */}
            <div className="border-t border-zinc-800 pt-4">
              <p className="text-zinc-500 text-xs font-semibold mb-3">ITEMS ORDERED</p>
              <div className="flex flex-col gap-2">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-zinc-300">{item.emoji} {item.name} × {item.qty}</span>
                    <span className="text-white font-bold">₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3">
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waMsg)}`}
            target="_blank" rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-bold py-3.5 rounded-2xl transition-colors">
            <MessageCircle size={18} /> Confirm on WhatsApp
          </a>
          <Link to="/" className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3.5 rounded-2xl transition-colors">
            <Home size={18} /> Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
