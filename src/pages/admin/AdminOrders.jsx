import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, RefreshCw, Phone } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

const STATUSES = ['placed', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled']
const STATUS_COLOR = {
  placed: 'bg-yellow-900/40 text-yellow-400 border-yellow-800',
  confirmed: 'bg-blue-900/40 text-blue-400 border-blue-800',
  preparing: 'bg-orange-900/40 text-orange-400 border-orange-800',
  out_for_delivery: 'bg-purple-900/40 text-purple-400 border-purple-800',
  delivered: 'bg-green-900/40 text-green-400 border-green-800',
  cancelled: 'bg-red-900/40 text-red-400 border-red-800',
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const WHATSAPP = import.meta.env.VITE_SHOP_WHATSAPP

  const fetchOrders = async () => {
    setLoading(true)
    let q = supabase.from('orders').select('*').order('created_at', { ascending: false })
    if (filter !== 'all') q = q.eq('order_status', filter)
    const { data } = await q
    setOrders(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchOrders() }, [filter])

  const updateStatus = async (id, status) => {
    await supabase.from('orders').update({ order_status: status }).eq('id', id)
    toast.success(`Order status updated to ${status.replace(/_/g, ' ')}`)
    fetchOrders()
  }

  const sendWhatsApp = (order) => {
    const items = order.items?.map(i => `${i.name} x${i.qty}`).join(', ')
    const msg = `✅ *Al-Halal Meat House*\n\nAssalamu Alaikum ${order.customer_name}!\n\nYour order *#${order.order_number}* has been confirmed! 🥩\n\n*Items:* ${items}\n*Total:* ₹${order.total}\n*Status:* ${order.order_status?.replace(/_/g, ' ')}\n\nJazak Allah Khair! We'll deliver fresh halal meat to you soon. 🚚`
    window.open(`https://wa.me/${order.customer_phone?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-white">Orders</h1>
        <button onClick={fetchOrders} className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm border border-zinc-800 hover:border-zinc-700 px-3 py-2 rounded-xl transition-colors">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
        {['all', ...STATUSES].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors capitalize ${
              filter === s ? 'bg-brand-700 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
            }`}>
            {s.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="h-32 bg-zinc-900 rounded-2xl animate-pulse" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 text-zinc-500">No orders found</div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map(order => (
            <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-brand-400 font-mono font-black text-sm">#{order.order_number}</span>
                  <p className="text-white font-bold mt-0.5">{order.customer_name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-zinc-500 text-xs flex items-center gap-1">
                      <Phone size={11} /> {order.customer_phone}
                    </span>
                    <span className="text-zinc-600 text-xs">{new Date(order.created_at).toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-brand-400 font-black text-xl">₹{order.total}</div>
                  <div className={`text-xs font-bold px-2 py-0.5 rounded-md border mt-1 inline-block ${
                    order.payment_method === 'cod' ? 'bg-zinc-800 text-zinc-300 border-zinc-700' : 'bg-green-900/40 text-green-400 border-green-800'
                  }`}>
                    {order.payment_method === 'cod' ? '💵 COD' : '✅ Paid Online'}
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="bg-zinc-800/50 rounded-xl p-3 mb-4">
                <div className="flex flex-wrap gap-2">
                  {order.items?.map((item, i) => (
                    <span key={i} className="text-xs bg-zinc-700 text-zinc-300 px-2.5 py-1 rounded-lg">
                      {item.emoji} {item.name} ×{item.qty}
                    </span>
                  ))}
                </div>
                <p className="text-zinc-500 text-xs mt-2">📍 {order.delivery_address}, {order.delivery_city}</p>
              </div>

              {/* Status + Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${STATUS_COLOR[order.order_status] || ''}`}>
                  {order.order_status?.replace(/_/g, ' ')}
                </span>

                <select value={order.order_status}
                  onChange={e => updateStatus(order.id, e.target.value)}
                  className="bg-zinc-800 border border-zinc-700 text-white text-xs rounded-xl px-3 py-1.5 outline-none cursor-pointer">
                  {STATUSES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                </select>

                <button onClick={() => sendWhatsApp(order)}
                  className="flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors ml-auto">
                  <MessageCircle size={13} /> WhatsApp Customer
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
