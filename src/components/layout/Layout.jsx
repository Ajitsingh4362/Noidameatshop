import { Outlet, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X, User, LogOut, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import WhatsAppFloat from './WhatsAppFloat'
import Footer from './Footer'

export default function Layout() {
  const { count } = useCart()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const WHATSAPP = import.meta.env.VITE_SHOP_WHATSAPP

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/shop?cat=Chicken', label: 'Chicken' },
    { to: '/shop?cat=Mutton', label: 'Mutton' },
    { to: '/shop?cat=Beef', label: 'Beef' },
    { to: '/shop?cat=Fish', label: 'Fish' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-brand-700 rounded-xl flex items-center justify-center text-xl font-black text-white">☪</div>
            <div>
              <div className="text-white font-black text-lg leading-none">Al-Halal</div>
              <div className="text-brand-400 text-[10px] font-semibold tracking-wide">MEAT HOUSE · NOIDA</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} className="px-3 py-2 text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-2">
            {user ? (
              <button onClick={() => signOut()} className="hidden md:flex items-center gap-1 text-zinc-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-zinc-800 transition-colors">
                <LogOut size={15} /> Sign Out
              </button>
            ) : (
              <Link to="/auth" className="hidden md:flex items-center gap-1 text-zinc-400 hover:text-white text-sm px-3 py-2 rounded-lg hover:bg-zinc-800 transition-colors">
                <User size={15} /> Sign In
              </Link>
            )}
            <Link to="/cart" className="relative flex items-center gap-2 bg-brand-700 hover:bg-brand-600 text-white font-bold px-4 py-2 rounded-xl transition-colors">
              <ShoppingCart size={18} />
              <span className="hidden sm:inline text-sm">Cart</span>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-white text-brand-700 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-zinc-800 text-zinc-400">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-zinc-800 bg-zinc-950"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {navLinks.map(l => (
                  <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
                    {l.label}
                  </Link>
                ))}
                {user ? (
                  <button onClick={() => { signOut(); setMenuOpen(false) }}
                    className="px-3 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors text-left flex items-center gap-2">
                    <LogOut size={15} /> Sign Out
                  </button>
                ) : (
                  <Link to="/auth" onClick={() => setMenuOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors flex items-center gap-2">
                    <User size={15} /> Sign In / Register
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* PAGE */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <WhatsAppFloat phone={WHATSAPP} />
    </div>
  )
}
