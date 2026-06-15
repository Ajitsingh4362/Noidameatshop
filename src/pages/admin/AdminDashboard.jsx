import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, IndianRupee, Users, TrendingUp } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ orders: 0, revenue: 0, pending: 0, today: 0 })
  const [recentOrders, setRecentOrders] = useState([])

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]
    Promise.all([
      supabase.from('orders').select('id, total, order_status, created_at, customer_name, customer_phone, payment_method'),
      supabase.from('orders').select('id').gte('created_at', today),
      supabase.from('orders').select('id').eq('order_status', 'placed'),
    ]).then(([all, todayRes, pendingRes]) => {
      const orders = all.data || []
      const revenue = orders.reduce((s, o) => s + (o.total || 0), 0)
      setStats({ orders: orders.length, revenue, pending: pendingRes.data?.length || 0, today: todayRes.data?.length || 0 })
      setRecentOrders(orders.slice(-10).reverse())
    })
  }, [])

  const STATUS_COLOR = {
    placed: 'bg-yellow-900/40 text-yellow-400 border-yellow-800',
    confirmed: 'bg-blue-900/40 text-blue-400 border-blue-800',
    preparing: 'bg-orange-900/40 text-orange-400 border-orange-800',
    out_for_delivery: 'bg-purple-900/40 text-purple-400 border-purple-800',
    delivered: 'bg-green-900/40 text-green-400 border-green-800',
    cancelled: 'bg-red-900/40 text-red-400 border-red-800',
  }

  const STAT_CARDS = [
    { label: 'Total Orders', value: stats.orders, icon: <ShoppingBag size={20} />, color: 'text-brand-400' },
    { label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: <IndianRupee size={20} />, color: 'text-green-400' },
    { label: "Today's Orders", value: stats.today, icon: <TrendingUp size={20} />, color: 'text-blue-400' },
    { label: 'Pending Orders', value: stats.pending, icon: <Users size={20} />, color: 'text-yellow-400' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-black text-white mb-6">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className={`${s.color} mb-3`}>{s.icon}</div>
            <div className={`text-2xl font-black ${s.color} mb-1`}>{s.value}</div>
            <div className="text-zinc-500 text-xs font-semibold">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-white font-black">Recent Orders</h2>
          <a href="/admin/orders" className="text-brand-400 text-sm font-bold hover:underline">View All →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 text-left">
                {['Order #', 'Customer', 'Total', 'Payment', 'Status', 'Time'].map(h => (
                  <th key={h} className="px-4 py-3 text-zinc-500 text-xs font-semibold uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                  <td className="px-4 py-3 text-brand-400 font-mono text-xs font-bold">#{o.order_number}</td>
                  <td className="px-4 py-3 text-white text-sm font-semibold">{o.customer_name}</td>
                  <td className="px-4 py-3 text-white text-sm font-black">₹{o.total}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${o.payment_method === 'cod' ? 'bg-zinc-800 text-zinc-300 border-zinc-700' : 'bg-green-900/40 text-green-400 border-green-800'}`}>
                      {o.payment_method === 'cod' ? 'COD' : 'Online'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${STATUS_COLOR[o.order_status] || ''}`}>
                      {o.order_status?.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-500 text-xs">
                    {new Date(o.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr><td colSpan={6} className="text-center py-10 text-zinc-600">No orders yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
