import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Save } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import toast from 'react-hot-toast'

export default function AdminSettings() {
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(false)
  const set = (k, v) => setSettings(s => ({ ...s, [k]: v }))

  useEffect(() => {
    supabase.from('settings').select('*').then(({ data }) => {
      const obj = {}
      data?.forEach(r => { obj[r.key] = r.value })
      setSettings(obj)
    })
  }, [])

  const save = async () => {
    setLoading(true)
    const upserts = Object.entries(settings).map(([key, value]) => ({ key, value }))
    const { error } = await supabase.from('settings').upsert(upserts, { onConflict: 'key' })
    if (error) toast.error(error.message)
    else toast.success('Settings saved!')
    setLoading(false)
  }

  const FIELDS = [
    { section: 'Shop Info', fields: [
      { label: 'Shop Name', key: 'shop_name' },
      { label: 'Phone', key: 'shop_phone' },
      { label: 'WhatsApp Number (with country code)', key: 'shop_whatsapp' },
      { label: 'Address', key: 'shop_address' },
    ]},
    { section: 'Delivery', fields: [
      { label: 'Free Delivery Above (₹)', key: 'free_delivery_above' },
      { label: 'Delivery Fee (₹)', key: 'delivery_fee' },
      { label: 'Opening Time', key: 'shop_open_time' },
      { label: 'Closing Time', key: 'shop_close_time' },
    ]},
    { section: 'Payment', fields: [
      { label: 'Razorpay Key ID', key: 'razorpay_key_id' },
    ]},
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-white">Settings</h1>
        <button onClick={save} disabled={loading}
          className="flex items-center gap-2 bg-brand-700 hover:bg-brand-600 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition-colors">
          <Save size={16} /> {loading ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="flex flex-col gap-6">
        {FIELDS.map(section => (
          <motion.div key={section.section} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <h2 className="text-white font-black mb-5 pb-3 border-b border-zinc-800">{section.section}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {section.fields.map(f => (
                <div key={f.key}>
                  <label className="text-zinc-400 text-xs font-semibold mb-1.5 block">{f.label}</label>
                  <input value={settings[f.key] || ''} onChange={e => set(f.key, e.target.value)} className="input" />
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
