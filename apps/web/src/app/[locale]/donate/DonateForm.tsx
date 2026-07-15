'use client'

import { useState } from 'react'
import Script from 'next/script'

const PRESET_AMOUNTS = [500, 1000, 2500, 5000]

export default function DonateForm({ isHi }: { isHi: boolean }) {
  const [amount, setAmount] = useState<number | ''>('')
  const [custom, setCustom] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [showOnWall, setShowOnWall] = useState(true)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const finalAmount = amount || Number(custom)
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!finalAmount || finalAmount < 10) { setError(isHi ? 'कृपया वैध राशि दर्ज करें।' : 'Please enter a valid amount.'); return }
    if (!form.name || !form.email) { setError(isHi ? 'कृपया नाम और ईमेल दर्ज करें।' : 'Please enter your name and email.'); return }
    if (!(window as any).Razorpay) { setError(isHi ? 'भुगतान गेटवे लोड हो रहा है, कृपया प्रतीक्षा करें।' : 'Payment gateway is loading, please wait.'); return }
    
    setStatus('submitting'); setError('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'}/donations/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: finalAmount, donorName: form.name, email: form.email, phone: form.phone, showOnWall }),
      })
      if (!res.ok) throw new Error('Order failed')
      const order = await res.json()

      const options = {
        key: order.key,
        amount: order.amount * 100,
        currency: 'INR',
        name: 'Lagni Devi Memorial Foundation',
        description: isHi ? 'उदार दान' : 'Generous Donation',
        order_id: order.orderId,
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'}/donations/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            })
            if (!verifyRes.ok) throw new Error('Verification failed')
            window.location.href = `/${isHi ? 'hi' : 'en'}/donate/success?orderId=${response.razorpay_order_id}&paymentId=${response.razorpay_payment_id}&amount=${finalAmount}&name=${encodeURIComponent(form.name)}`
          } catch (err) {
            setError(isHi ? 'सत्यापन विफल रहा।' : 'Payment verification failed.')
            setStatus('idle')
          }
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: '#690A10',
        },
      }

      const rzp = new (window as any).Razorpay(options)
      rzp.open()
      setStatus('idle')
    } catch {
      setStatus('error')
      setError(isHi ? 'भुगतान शुरू करने में त्रुटि। बैंक ट्रांसफर का उपयोग करें।' : 'Could not initiate payment. Please use bank transfer.')
    }
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-card p-8 space-y-5">
      <h2 className={`font-display text-xl font-bold text-ink${isHi ? ' font-devanagari' : ''}`}>
        {isHi ? 'ऑनलाइन दान करें' : 'Donate Online'}
      </h2>

      {/* Preset amounts */}
      <div>
        <label className={`block text-sm font-semibold text-ink-700 mb-2${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'राशि चुनें (₹)' : 'Select Amount (₹)'}
        </label>
        <div className="grid grid-cols-4 gap-2 mb-3">
          {PRESET_AMOUNTS.map(a => (
            <button
              key={a}
              type="button"
              onClick={() => { setAmount(a); setCustom('') }}
              className={`py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
                amount === a
                  ? 'bg-crimson text-cream border-crimson'
                  : 'bg-white text-ink-600 border-cream-300 hover:border-crimson'
              }`}
            >
              ₹{a.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
        <input
          type="number"
          min={10}
          placeholder={isHi ? 'अन्य राशि दर्ज करें' : 'Or enter custom amount'}
          value={custom}
          onChange={e => { setCustom(e.target.value); setAmount('') }}
          className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-crimson"
        />
      </div>

      {/* Donor details */}
      {[
        { key: 'name', label: isHi ? 'आपका नाम *' : 'Your Name *' },
        { key: 'email', label: isHi ? 'ईमेल *' : 'Email *', type: 'email' },
        { key: 'phone', label: isHi ? 'मोबाइल नंबर' : 'Phone Number', type: 'tel' },
      ].map(({ key, label, type = 'text' }) => (
        <div key={key}>
          <label className={`block text-sm font-semibold text-ink-700 mb-1.5${isHi ? ' font-devanagari' : ''}`}>{label}</label>
          <input
            type={type}
            value={form[key as keyof typeof form]}
            onChange={set(key as keyof typeof form)}
            className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-crimson"
          />
        </div>
      ))}

      {/* Wall of Donors Opt-in */}
      <div className="flex items-center space-x-2.5 py-1">
        <input
          type="checkbox"
          id="showOnWall"
          checked={showOnWall}
          onChange={e => setShowOnWall(e.target.checked)}
          className="h-4.5 w-4.5 rounded border-cream-300 text-crimson focus:ring-crimson cursor-pointer"
        />
        <label htmlFor="showOnWall" className={`text-sm text-ink-700 cursor-pointer select-none${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'दानदाताओं की दीवार पर मेरा नाम दिखाएं' : 'Show my name on the Wall of Donors'}
        </label>
      </div>

      {finalAmount > 0 && (
        <div className="bg-crimson-50 rounded-lg p-3 text-center">
          <p className="text-crimson font-semibold">
            {isHi ? 'दान राशि:' : 'Donation Amount:'} ₹{finalAmount.toLocaleString('en-IN')}
          </p>
        </div>
      )}

      {error && <p className={`text-red-500 text-sm${isHi ? ' font-devanagari' : ''}`}>{error}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-gold text-ink font-bold py-3.5 rounded-lg hover:bg-gold-400 transition-colors disabled:opacity-60 text-lg"
      >
        {status === 'submitting'
          ? (isHi ? 'प्रोसेस हो रहा है…' : 'Processing…')
          : (isHi ? '💛 अभी दान करें' : '💛 Donate Now')}
      </button>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
    </form>
  )
}
