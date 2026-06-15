import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { ShoppingCart, Shield, Clock, Truck, Leaf, Star, ChevronRight, MessageCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/shop/ProductCard'

const CATEGORIES = [
  { label: 'Chicken', emoji: '🍗', cat: 'Chicken' },
  { label: 'Mutton', emoji: '🥩', cat: 'Mutton' },
  { label: 'Beef', emoji: '🐄', cat: 'Beef' },
  { label: 'Fish', emoji: '🐟', cat: 'Fish' },
  { label: 'Ready to Cook', emoji: '🌭', cat: 'Ready to Cook' },
  { label: 'Eggs', emoji: '🥚', cat: 'Eggs' },
]

const TRUST = [
  { icon: <Clock size={18} />, title: '2-Hour Delivery', sub: 'Noida & nearby areas' },
  { icon: <Leaf size={18} />, title: '100% Fresh', sub: 'Sourced daily from farms' },
  { icon: <Shield size={18} />, title: 'Halal Certified', sub: 'Jamiat Ulama Hind' },
  { icon: <Truck size={18} />, title: 'Free Delivery', sub: 'On orders above ₹499' },
]

const REVIEWS = [
  { name: 'Mohammed Arshad', rating: 5, text: 'Best halal meat in Noida! Chicken is always fresh and delivery is super fast.', loc: 'Sector 18, Noida' },
  { name: 'Imran Khan', rating: 5, text: 'Mutton quality is top notch. Slaughtered as per Sharia — no doubt at all.', loc: 'Sector 62, Noida' },
  { name: 'Fatima Begum', rating: 5, text: 'Love the online ordering! Beef boti is amazing for curries. Highly recommend.', loc: 'Sector 9, Noida' },
]

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }
const stagger = { show: { transition: { staggerChildren: 0.1 } } }

export default function HomePage() {
  const [products, setProducts] = useState([])
  const WHATSAPP = import.meta.env.VITE_SHOP_WHATSAPP

  useEffect(() => {
    supabase.from('products').select('*').eq('in_stock', true).limit(5)
      .then(({ data }) => setProducts(data || []))
  }, [])

  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center bg-zinc-950 overflow-hidden">
        {/* animated background blobs */}
        <motion.div animate={{ x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-10 w-72 h-72 bg-brand-900/30 rounded-full blur-3xl pointer-events-none" />
        <motion.div animate={{ x: [0, -20, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-brand-800/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 w-full py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="z-10">
            <motion.div variants={fadeUp}
              className="inline-flex items-center gap-2 bg-brand-900/40 border border-brand-800 rounded-full px-4 py-2 text-brand-300 text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              ☪️ 100% Halal Certified — Jamiat Ulama Hind
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-5">
              Noida Ki<br />
              <span className="text-brand-500">Sabse Taza</span><br />
              Halal Meat 🥩
            </motion.h1>

            <motion.p variants={fadeUp} className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-lg">
              Farm-fresh chicken, mutton, beef & fish — slaughtered as per Islamic Sharia.
              Delivered to your door in 2 hours. No frozen meat. Ever.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Link to="/shop"
                className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-600 text-white font-bold px-7 py-4 rounded-2xl text-base transition-all duration-200 hover:shadow-lg hover:shadow-brand-900/40">
                <ShoppingCart size={20} /> Order Now
              </Link>
              <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Assalamu Alaikum! I want to place an order.')}`}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white font-bold px-7 py-4 rounded-2xl text-base transition-all duration-200">
                <MessageCircle size={20} /> WhatsApp Order
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-5 mt-8">
              <div className="flex -space-x-2">
                {['👨', '👩', '👨', '👩'].map((e, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-zinc-700 border-2 border-zinc-950 flex items-center justify-center text-sm">{e}</div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={13} className="fill-yellow-400 text-yellow-400" />)}
                  <span className="text-white font-bold text-sm ml-1">4.9</span>
                </div>
                <p className="text-zinc-500 text-xs">500+ happy customers in Noida</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — 3D floating card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden lg:flex flex-col gap-4 z-10"
          >
            {/* Big promo card */}
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="bg-gradient-to-br from-brand-900 to-zinc-900 border border-brand-800 rounded-3xl p-8 text-center shadow-2xl shadow-brand-950/60">
              <div className="text-7xl mb-4">🥩</div>
              <div className="text-5xl font-black text-white mb-1">20% OFF</div>
              <p className="text-brand-300 font-semibold mb-4">On your first order</p>
              <div className="border border-dashed border-brand-600 rounded-xl px-6 py-3 inline-block">
                <span className="text-brand-300 font-black text-xl tracking-widest">HALAL20</span>
              </div>
            </motion.div>

            {/* Mini info cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🚚', title: 'Free Delivery', sub: 'Above ₹499' },
                { emoji: '⏱️', title: '2-Hour', sub: 'Express Delivery' },
                { emoji: '☪️', title: 'Halal Cert.', sub: 'Verified & Trusted' },
                { emoji: '❄️', title: 'Never Frozen', sub: 'Always Fresh' },
              ].map((c, i) => (
                <motion.div key={i}
                  animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
                  transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center">
                  <div className="text-2xl mb-1">{c.emoji}</div>
                  <div className="text-white font-bold text-sm">{c.title}</div>
                  <div className="text-zinc-500 text-xs">{c.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="bg-brand-700 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                className="flex items-center gap-3">
                <div className="text-white opacity-80">{t.icon}</div>
                <div>
                  <p className="text-white font-bold text-sm">{t.title}</p>
                  <p className="text-red-200 text-xs">{t.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── CATEGORIES ── */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-3xl font-black text-white mb-2">Shop by Category</motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-500 mb-8">Choose your favourite halal meat</motion.p>
            <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {CATEGORIES.map((c, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <Link to={`/shop?cat=${c.cat}`}>
                    <motion.div whileHover={{ scale: 1.07, y: -4 }} whileTap={{ scale: 0.97 }}
                      className="bg-zinc-900 border border-zinc-800 hover:border-brand-700 rounded-2xl p-4 text-center transition-colors cursor-pointer group">
                      <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">{c.emoji}</div>
                      <div className="text-white font-bold text-xs">{c.label}</div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BESTSELLERS ── */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="show" variants={stagger} viewport={{ once: true }}>
            <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-black text-white mb-1">🔥 Bestsellers</h2>
                <p className="text-zinc-500">Our most loved halal cuts</p>
              </div>
              <Link to="/shop" className="flex items-center gap-1 text-brand-400 hover:text-brand-300 font-bold text-sm transition-colors">
                View All <ChevronRight size={16} />
              </Link>
            </motion.div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HALAL ASSURANCE ── */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-brand-900 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="text-6xl mb-4">☪️</div>
              <h2 className="text-3xl font-black text-white mb-3">100% Halal — No Compromise</h2>
              <p className="text-zinc-400 leading-relaxed mb-6">
                Every single piece of meat at Al-Halal Meat House is slaughtered following strict Islamic Sharia guidelines.
                Our certification from Jamiat Ulama Hind guarantees that you and your family consume only what is permissible.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-green-900/40 border border-green-800 text-green-400 font-bold text-xs px-3 py-1.5 rounded-lg">☪ Jamiat Ulama Hind Certified</span>
                <span className="bg-brand-900/40 border border-brand-800 text-brand-400 font-bold text-xs px-3 py-1.5 rounded-lg">FSSAI Licensed</span>
                <span className="bg-blue-900/40 border border-blue-800 text-blue-400 font-bold text-xs px-3 py-1.5 rounded-lg">Cert No: JUH-NDA-2024-0871</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🐄', title: 'Hand Slaughtered', sub: 'By trained Muslim staff following Zabiha' },
                { emoji: '🩸', title: 'Full Blood Drained', sub: 'Ensuring cleanliness as per Sharia' },
                { emoji: '🌿', title: 'No Hormones', sub: 'Pure natural farm-raised animals' },
                { emoji: '❄️', title: 'Never Frozen', sub: 'Fresh delivery same day from farm' },
              ].map((f, i) => (
                <motion.div key={i} whileHover={{ scale: 1.03 }}
                  className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4">
                  <div className="text-2xl mb-2">{f.emoji}</div>
                  <div className="text-white font-bold text-sm mb-1">{f.title}</div>
                  <div className="text-zinc-500 text-xs leading-relaxed">{f.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-3xl font-black text-white mb-2 text-center">What Our Customers Say</motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-500 text-center mb-10">500+ happy families in Noida trust us</motion.p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {REVIEWS.map((r, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ y: -5 }}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-zinc-300 text-sm leading-relaxed mb-4">"{r.text}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-brand-800 rounded-full flex items-center justify-center text-sm font-bold text-white">
                      {r.name[0]}
                    </div>
                    <div>
                      <div className="text-white text-xs font-bold">{r.name}</div>
                      <div className="text-zinc-600 text-xs">{r.loc}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 rounded-3xl p-10 text-center relative overflow-hidden">
            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-brand-700/10 rounded-3xl" />
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-3 relative z-10">
              Ready to Order Fresh Halal Meat? 🥩
            </h2>
            <p className="text-red-200 mb-6 relative z-10">Use code <strong>HALAL20</strong> for 20% off your first order!</p>
            <div className="flex flex-wrap justify-center gap-3 relative z-10">
              <Link to="/shop" className="bg-white text-brand-700 font-black px-8 py-3.5 rounded-2xl hover:bg-red-50 transition-colors text-sm">
                🛒 Shop Now
              </Link>
              <a href={`https://wa.me/${import.meta.env.VITE_SHOP_WHATSAPP}?text=${encodeURIComponent('Hi! I want to order.')}`}
                target="_blank" rel="noreferrer"
                className="bg-green-600 text-white font-black px-8 py-3.5 rounded-2xl hover:bg-green-500 transition-colors text-sm flex items-center gap-2">
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
