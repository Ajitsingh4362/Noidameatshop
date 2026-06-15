import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CreditCard, Truck, MapPin, User, Phone, Mail, Navigation } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

const SHOP_LAT = 28.5355
const SHOP_LNG = 77.3910

function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function CheckoutPage() {
  const { items, total, deliveryFee, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [payMethod, setPayMethod] = useState('cod')
  const [userLoc, setUserLoc] = useState(null)
  const [estMins, setEstMins] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: 'Noida' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const { latitude: lat, longitude: lng } = pos.coords
        setUserLoc({ lat, lng })
        const dist = getDistanceKm(SHOP_LAT, SHOP_LNG, lat, lng)
        const mins = Math.round(20 + dist * 8)
        setEstMins(mins)
      })
    }
  }, [])

  const loadRazorpay = () => new Promise(resolve => {
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => resolve(true)
    s.onerror = () => resolve(false)
    document.body.appendChild(s)
  })

  const generateOrderNumber = () => `AH${Date.now().toString().slice(-8)}`

  const createOrderInDB = async (extraFields = {}) => {
    const orderNum = generateOrderNumber()
    const payload = {
      order_number: orderNum,
      user_id: user?.id || null,
      customer_name: form.name,
      customer_phone: form.phone,
      customer_email: form.email || null,
      delivery_address: form.address,
      delivery_city: form.city,
      delivery_lat: userLoc?.lat || null,
      delivery_lng: userLoc?.lng || null,
      items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, emoji: i.image_emoji })),
      subtotal: total,
      delivery_fee: deliveryFee,
      total: total + deliveryFee,
      payment_method: payMethod,
      estimated_delivery_mins: estMins,
      ...extraFields,
    }
    const { data, error } = await supabase.from('orders').insert(payload).select().single()
    if (error) throw error
    return data
  }

  const handleCOD = async () => {
    if (!form.name || !form.phone || !form.address) return toast.error('Please fill all required fields')
    setLoading(true)
    try {
      const order = await createOrderInDB({ payment_status: 'pending', order_status: 'placed' })
      clearCart()
      navigate(`/order-success/${order.id}`)
    } catch (e) {
      toast.error('Order failed: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRazorpay = async () => {
    if (!form.name || !form.phone || !form.address) return toast.error('Please fill all required fields')
    const ok = await loadRazorpay()
    if (!ok) return toast.error('Razorpay failed to load')
    setLoading(true)
    try {
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: (total + deliveryFee) * 100,
        currency: 'INR',
        name: 'Al-Halal Meat House',
        description: `Order — ${items.length} items`,
        handler: async (response) => {
          const order = await createOrderInDB({
            payment_status: 'paid',
            order_status: 'confirmed',
            razorpay_payment_id: response.razorpay_payment_id,
          })
          clearCart()
          navigate(`/order-success/${order.id}`)
        },
        prefill: { name: form.name, contact: form.phone, email: form.email },
        theme: { color: '#c11313' },
        modal: { ondismiss: () => setLoading(false) }
      }
      new window.Razorpay(options).open()
    } catch (e) {
      toast.error('Payment failed: ' + e.message)
      setLoading(false)
    }
  }

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black text-white mb-8">Checkout</h1>
      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT — Form */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Delivery Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-white font-black text-lg mb-5 flex items-center gap-2">
              <MapPin size={18} className="text-brand-500" /> Delivery Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Full Name *</label>
                <input value={form.name} onChange={e => set('name', e.target.value)}
                  placeholder="Mohammed Ali" className="input" />
              </div>
              <div>
                <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Phone Number *</label>
                <input value={form.phone} onChange={e => set('phone', e.target.value)}
                  placeholder="+91 98765 43210" className="input" type="tel" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Email (optional)</label>
                <input value={form.email} onChange={e => set('email', e.target.value)}
                  placeholder="you@email.com" className="input" type="email" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">Delivery Address *</label>
                <textarea value={form.address} onChange={e => set('address', e.target.value)}
                  placeholder="House/Flat No., Street, Area, Noida..."
                  rows={3} className="input resize-none" />
              </div>
              <div>
                <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">City</label>
                <input value={form.city} onChange={e => set('city', e.target.value)} className="input" />
              </div>
            </div>

            {/* GPS estimate */}
            {estMins && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="mt-4 bg-green-900/20 border border-green-800/40 rounded-xl p-3 flex items-center gap-2">
                <Navigation size={15} className="text-green-400 shrink-0" />
                <p className="text-green-400 text-sm font-semibold">
                  📍 Estimated delivery: <strong>{estMins}–{estMins + 15} minutes</strong> based on your location
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Payment Method */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-white font-black text-lg mb-5 flex items-center gap-2">
              <CreditCard size={18} className="text-brand-500" /> Payment Method
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { id: 'cod', icon: <Truck size={20} />, label: 'Cash on Delivery', sub: 'Pay when you receive' },
                { id: 'razorpay', icon: <CreditCard size={20} />, label: 'Pay Online', sub: 'UPI, Card, Net Banking' },
              ].map(m => (
                <button key={m.id} onClick={() => setPayMethod(m.id)}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                    payMethod === m.id ? 'border-brand-600 bg-brand-900/20' : 'border-zinc-800 hover:border-zinc-700'
                  }`}>
                  <div className={payMethod === m.id ? 'text-brand-400' : 'text-zinc-500'}>{m.icon}</div>
                  <div>
                    <div className="text-white font-bold text-sm">{m.label}</div>
                    <div className="text-zinc-500 text-xs">{m.sub}</div>
                  </div>
                  <div className={`ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    payMethod === m.id ? 'border-brand-500' : 'border-zinc-600'
                  }`}>
                    {payMethod === m.id && <div className="w-2 h-2 bg-brand-500 rounded-full" />}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Guest note */}
          {!user && (
            <div className="bg-blue-900/20 border border-blue-800/40 rounded-xl p-4 text-sm text-blue-300">
              💡 You're checking out as a guest. <a href="/auth" className="underline font-bold">Sign in</a> to track your orders easily.
            </div>
          )}
        </div>

        {/* RIGHT — Summary */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-fit sticky top-20">
          <h2 className="text-white font-black text-lg mb-4">Order Summary</h2>
          <div className="flex flex-col gap-2 mb-4">
            {items.map(i => (
              <div key={i.id} className="flex justify-between items-center text-sm">
                <span className="text-zinc-400 truncate mr-2">{i.image_emoji} {i.name} × {i.qty}</span>
                <span className="text-white font-bold shrink-0">₹{i.price * i.qty}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-800 pt-3 flex flex-col gap-2 mb-5">
            <div className="flex justify-between text-sm"><span className="text-zinc-400">Subtotal</span><span className="text-white">₹{total}</span></div>
            <div className="flex justify-between text-sm"><span className="text-zinc-400">Delivery</span>
              <span className={deliveryFee === 0 ? 'text-green-400 font-bold' : 'text-white'}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            <div className="flex justify-between font-black text-base border-t border-zinc-800 pt-2 mt-1">
              <span className="text-white">Total</span>
              <span className="text-brand-400">₹{total + deliveryFee}</span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={payMethod === 'cod' ? handleCOD : handleRazorpay}
            disabled={loading}
            className="w-full bg-brand-700 hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl transition-colors flex items-center justify-center gap-2">
            {loading ? (
              <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
            ) : payMethod === 'cod' ? (
              <><Truck size={18} /> Place Order (COD)</>
            ) : (
              <><CreditCard size={18} /> Pay ₹{total + deliveryFee}</>
            )}
          </motion.button>

          <p className="text-zinc-600 text-xs text-center mt-3">
            By placing order you agree to our <a href="/terms" className="text-brand-500 hover:underline">Terms & Conditions</a>
          </p>
        </div>
      </div>
    </div>
  )
}
