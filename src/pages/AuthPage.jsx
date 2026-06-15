import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function AuthPage() {
  const [mode, setMode] = useState('signin')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' })
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async () => {
    setLoading(true)
    try {
      if (mode === 'signin') {
        const { error } = await signIn(form.email, form.password)
        if (error) throw error
        toast.success('Welcome back!')
        navigate('/')
      } else {
        const { data, error } = await signUp(form.email, form.password, { full_name: form.name })
        if (error) throw error
        if (data.user) {
          await supabase.from('profiles').upsert({
            id: data.user.id, full_name: form.name, phone: form.phone
          })
        }
        toast.success('Account created! Please check your email.')
      }
    } catch (e) {
      toast.error(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">☪️</div>
          <h1 className="text-3xl font-black text-white">{mode === 'signin' ? 'Welcome Back' : 'Create Account'}</h1>
          <p className="text-zinc-500 mt-1">{mode === 'signin' ? 'Sign in to track your orders' : 'Join Al-Halal Meat House'}</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          {/* Toggle */}
          <div className="grid grid-cols-2 bg-zinc-800 rounded-xl p-1 mb-6">
            {['signin', 'signup'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`py-2 rounded-lg text-sm font-bold transition-colors ${mode === m ? 'bg-brand-700 text-white' : 'text-zinc-400'}`}>
                {m === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {mode === 'signup' && (
              <>
                <div className="relative">
                  <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input value={form.name} onChange={e => set('name', e.target.value)}
                    placeholder="Full Name" className="input pl-10" />
                </div>
                <div className="relative">
                  <Phone size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input value={form.phone} onChange={e => set('phone', e.target.value)}
                    placeholder="Phone Number" className="input pl-10" type="tel" />
                </div>
              </>
            )}
            <div className="relative">
              <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input value={form.email} onChange={e => set('email', e.target.value)}
                placeholder="Email Address" className="input pl-10" type="email" />
            </div>
            <div className="relative">
              <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input value={form.password} onChange={e => set('password', e.target.value)}
                placeholder="Password" className="input pl-10 pr-10" type={show ? 'text' : 'password'} />
              <button onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={handleSubmit} disabled={loading}
              className="w-full bg-brand-700 hover:bg-brand-600 disabled:opacity-50 text-white font-black py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              {loading
                ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Loading...</>
                : mode === 'signin' ? 'Sign In' : 'Create Account'
              }
            </motion.button>
          </div>

          <div className="border-t border-zinc-800 mt-5 pt-4 text-center">
            <p className="text-zinc-500 text-sm">Or continue without account</p>
            <a href="/checkout" className="text-brand-400 text-sm font-bold hover:underline">
              Guest Checkout →
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
