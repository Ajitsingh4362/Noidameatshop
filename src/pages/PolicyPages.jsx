import { motion } from 'framer-motion'

function PolicyPage({ title, children }) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-white mb-2">{title}</h1>
        <p className="text-zinc-500 text-sm mb-8">Last updated: June 2026</p>
        <div className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed space-y-6">
          {children}
        </div>
      </motion.div>
    </div>
  )
}

export function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions">
      <section>
        <h2 className="text-white font-black text-lg mb-2">1. Acceptance of Terms</h2>
        <p>By placing an order on Al-Halal Meat House ("we", "us", "our"), you agree to these Terms & Conditions. Please read them carefully before ordering.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">2. Products & Halal Certification</h2>
        <p>All products sold on this platform are 100% Halal certified by Jamiat Ulama Hind. We guarantee that all animals are slaughtered as per Islamic Sharia guidelines. Our Halal Certificate Number is JUH-NDA-2024-0871.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">3. Ordering & Payment</h2>
        <p>Orders can be placed online with Cash on Delivery (COD) or online payment via Razorpay (UPI, Cards, Net Banking). All prices are inclusive of applicable taxes. We reserve the right to refuse or cancel orders at our discretion.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">4. Delivery</h2>
        <p>We deliver within Noida and nearby areas. Estimated delivery time is 2 hours from order confirmation, subject to availability and demand. Free delivery on orders above ₹499. A delivery fee of ₹40 applies on smaller orders.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">5. Cancellation</h2>
        <p>Orders can be cancelled within 15 minutes of placement by contacting us on WhatsApp. Once the order is confirmed and preparation has started, cancellations may not be possible.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">6. Liability</h2>
        <p>We are not liable for any indirect, incidental, or consequential damages arising from the use of our products or services. Our maximum liability is limited to the order value.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">7. Contact</h2>
        <p>For any queries, contact us at: +91 98765 43210 or WhatsApp us at the same number.</p>
      </section>
    </PolicyPage>
  )
}

export function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy">
      <section>
        <h2 className="text-white font-black text-lg mb-2">1. Information We Collect</h2>
        <p>We collect your name, phone number, email address, and delivery address when you place an order. We also collect device and usage data to improve our services.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">2. How We Use Your Information</h2>
        <p>Your information is used to: process and deliver your orders, communicate order updates via WhatsApp, improve our products and services, and comply with legal obligations. We do not sell your personal data to third parties.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">3. Data Storage</h2>
        <p>Your data is securely stored on Supabase (PostgreSQL), hosted on servers with industry-standard encryption. We retain your data for up to 3 years for accounting and legal purposes.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">4. Payment Security</h2>
        <p>Online payments are processed by Razorpay, a PCI-DSS compliant payment gateway. We do not store your card or banking details on our servers.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">5. Your Rights</h2>
        <p>You have the right to access, correct, or delete your personal data. Contact us at +91 98765 43210 to exercise these rights.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">6. WhatsApp Communication</h2>
        <p>By placing an order, you consent to receiving order updates and confirmations via WhatsApp. You may opt out at any time by contacting us.</p>
      </section>
    </PolicyPage>
  )
}

export function ReturnPage() {
  return (
    <PolicyPage title="Return & Refund Policy">
      <section>
        <h2 className="text-white font-black text-lg mb-2">1. Freshness Guarantee</h2>
        <p>We guarantee that all meat delivered is fresh, clean, and as described. If you receive a product that does not meet our quality standards, we will replace it or issue a full refund.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">2. Eligibility for Return/Refund</h2>
        <p>You are eligible for a return or refund if: the product delivered is visibly spoiled or contaminated, wrong product was delivered, significantly less quantity than ordered was delivered. Claims must be raised within 1 hour of delivery with a photo/video proof.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">3. Non-Returnable Cases</h2>
        <p>We do not accept returns if: the product has been cooked or partially consumed, the complaint is raised more than 1 hour after delivery, the complaint is due to personal taste preference.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">4. Refund Process</h2>
        <p>Approved refunds for online payments will be processed within 5-7 business days to the original payment method. For COD orders, refunds will be issued via bank transfer or UPI within 3 business days.</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">5. How to Raise a Complaint</h2>
        <p>WhatsApp us at +91 98765 43210 with your order number, photo/video of the product, and a description of the issue. Our team will respond within 30 minutes during business hours (6 AM – 10 PM).</p>
      </section>
      <section>
        <h2 className="text-white font-black text-lg mb-2">6. Cancellation Refunds</h2>
        <p>If you cancel within 15 minutes of placing the order, you will receive a full refund. Cancellations after preparation has started will not be eligible for refunds.</p>
      </section>
    </PolicyPage>
  )
}
