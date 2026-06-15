import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, ShoppingBag, Package, Settings, Menu, X, LogOut } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL

const NAV = [
  { to: '/admin', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/admin/orders', icon: <ShoppingBag size={18} />, label: 'Orders' },
  { to: '/admin/products', icon: <Package size={18} />, label: 'Products' },
  { to: '/admin/settings', icon: <Settings size={18} />, label: 'Settings' },
]

export default function AdminLayout() {
  const location = useLocation()
  const [sideOpen, setSideOpen] = useState(false)

  // Simple admin gate — in prod use Supabase RLS + role
  const authed = sessionStorage.getItem('admin_authed')
  if (!authed) return <AdminLogin />

  const SideNav = () => (
    <div className="flex flex-col h-full bg-zinc-950 border-r border-zinc-800">
      <div className="p-5 border-b border-zinc-800 flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-700 rounded-lg flex items-center justify-center text-white font-black text-sm">☪</div>
        <div>
          <div className="text-white font-black text-sm">Al-Halal Admin</div>
          <div className="text-zinc-600 text-xs">Control Panel</div>
        </div>
      </div>
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {NAV.map(n => {
          const active = location.pathname === n.to
          return (
            <Link key={n.to} to={n.to} onClick={() => setSideOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                active ? 'bg-brand-700 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}>
              {n.icon} {n.label}
            </Link>
          )
        })}
      </nav>
      <div className="p-3 border-t border-zinc-800">
        <button onClick={() => { sessionStorage.removeItem('admin_authed'); window.location.href = '/' }}
          className="flex items-center gap-2 text-zinc-500 hover:text-white text-sm px-3 py-2 rounded-xl hover:bg-zinc-800 transition-colors w-full">
          <LogOut size={16} /> Exit Admin
        </button>
        <Link to="/" className="flex items-center gap-2 text-zinc-500 hover:text-brand-400 text-xs px-3 py-1.5 transition-colors">
          ← Back to Store
        </Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-56 shrink-0 fixed inset-y-0 left-0 z-30">
        <SideNav />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sideOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSideOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden" />
            <motion.aside initial={{ x: -224 }} animate={{ x: 0 }} exit={{ x: -224 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 w-56 z-50 lg:hidden">
              <SideNav />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 lg:ml-56 flex flex-col min-h-screen">
        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-zinc-800 sticky top-0 z-20">
          <button onClick={() => setSideOpen(true)} className="text-zinc-400 hover:text-white">
            <Menu size={22} />
          </button>
          <span className="text-white font-black text-sm">Admin Panel</span>
          <div className="w-8" />
        </div>
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function AdminLogin() {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')

  const handle = () => {
    if (pw === import.meta.env.VITE_ADMIN_PASSWORD) {
      sessionStorage.setItem('admin_authed', '1')
      window.location.reload()
    } else {
      setErr('Wrong password')
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-2xl font-black text-white">Admin Login</h1>
          <p className="text-zinc-500 text-sm mt-1">Al-Halal Meat House</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <input value={pw} onChange={e => { setPw(e.target.value); setErr('') }}
            onKeyDown={e => e.key === 'Enter' && handle()}
            placeholder="Admin Password" type="password" className="input mb-3" />
          {err && <p className="text-red-400 text-sm mb-3">{err}</p>}
          <button onClick={handle}
            className="w-full bg-brand-700 hover:bg-brand-600 text-white font-black py-3 rounded-xl transition-colors">
            Enter Admin Panel
          </button>
        </div>
      </motion.div>
    </div>
  )
}
