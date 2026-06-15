import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 bg-brand-700 rounded-xl flex items-center justify-center text-xl font-black text-white">☪</div>
              <div>
                <div className="text-white font-black text-lg leading-none">Al-Halal</div>
                <div className="text-brand-400 text-[10px] font-semibold">MEAT HOUSE · NOIDA</div>
              </div>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">Fresh 100% Halal certified meat delivered to your doorstep in Noida. Slaughtered as per Islamic Sharia.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[['/', 'Home'], ['/shop', 'Shop All'], ['/cart', 'My Cart'], ['/auth', 'Sign In']].map(([to, label]) => (
                <Link key={to} to={to} className="text-zinc-500 hover:text-brand-400 text-sm transition-colors">{label}</Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Policies</h4>
            <div className="flex flex-col gap-2">
              {[['/terms', 'Terms & Conditions'], ['/privacy', 'Privacy Policy'], ['/returns', 'Return & Refund']].map(([to, label]) => (
                <Link key={to} to={to} className="text-zinc-500 hover:text-brand-400 text-sm transition-colors">{label}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-zinc-500">
                <MapPin size={14} className="text-brand-500 shrink-0 mt-0.5" />
                Shop 14, Old Railway Road, Sector 7, Noida
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Phone size={14} className="text-brand-500 shrink-0" />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-500">
                <Clock size={14} className="text-brand-500 shrink-0" />
                6:00 AM – 10:00 PM (Daily)
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
          <span>© 2026 Al-Halal Meat House, Noida. All rights reserved.</span>
          <div className="flex items-center gap-1">
            <span className="bg-green-900/30 text-green-400 px-2 py-0.5 rounded font-semibold">☪ Halal Certified</span>
            <span className="bg-brand-900/30 text-brand-400 px-2 py-0.5 rounded font-semibold">FSSAI Licensed</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
