# 🕌 Al-Halal Meat House — Website

Premium halal meat e-commerce website for Noida.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open: http://localhost:5173

## 🔑 .env Setup

Fill in your `.env` file:

```
VITE_SUPABASE_URL=https://jtvucjzumldlwdjuodqa.supabase.co
VITE_SUPABASE_ANON_KEY=<already filled>
VITE_RAZORPAY_KEY_ID=rzp_live_XXXX    ← get from razorpay.com/dashboard
VITE_SHOP_WHATSAPP=919876543210        ← your real number
VITE_ADMIN_PASSWORD=Admin@12345        ← change this!
```

## 🛠 Tech Stack
- **Frontend**: React 18 + Vite + TailwindCSS
- **Animation**: Framer Motion (3D effects)
- **Backend**: Supabase (PostgreSQL)
- **Payments**: Razorpay + COD
- **Hosting**: Vercel (recommended)

## 📱 Pages
| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, categories, products |
| `/shop` | All products with filter |
| `/cart` | Shopping cart |
| `/checkout` | Checkout (Razorpay/COD) |
| `/order-success/:id` | Order confirmation |
| `/auth` | Sign In / Sign Up |
| `/terms` | Terms & Conditions |
| `/privacy` | Privacy Policy |
| `/returns` | Return & Refund Policy |
| `/admin` | Admin panel |
| `/admin/orders` | Manage orders |
| `/admin/products` | Manage products |
| `/admin/settings` | Shop settings |

## 🔐 Admin Panel
- URL: `/admin`
- Password: `Admin@12345` (change in `.env`)
- Features: Order management, WhatsApp confirmation, product CRUD, settings

## 🚀 Deploy to Vercel
```bash
npm run build
# Upload dist/ to Vercel or connect GitHub repo
```

## 💳 Razorpay Setup
1. Go to razorpay.com/dashboard
2. Create account → Get API keys
3. Replace `VITE_RAZORPAY_KEY_ID` in `.env`
4. For production use `rzp_live_` keys

## 📞 WhatsApp Integration
- Float button: bottom right of every page
- Admin can send order confirmation to customer's WhatsApp
- Set your number in `.env` as `VITE_SHOP_WHATSAPP`

Built with ❤️ by Zentrycs Technology
