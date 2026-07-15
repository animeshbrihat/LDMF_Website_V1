'use client'

import { useState } from 'react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'

export default function ContactForm({ isHi }: { isHi: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.subject || !form.message) {
      setError(isHi ? 'कृपया सभी आवश्यक फील्ड भरें।' : 'Please fill all required fields.')
      return
    }
    setStatus('submitting'); setError('')
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
    } catch {
      setStatus('error')
      setError(isHi ? 'सबमिट करने में त्रुटि। पुनः प्रयास करें।' : 'Submission failed. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-white rounded-2xl shadow-card p-10 text-center flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className={`font-display text-xl font-bold text-crimson mb-2${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'संदेश भेज दिया गया!' : 'Message Sent!'}
        </h2>
        <p className={`text-ink-500 text-sm${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'हम जल्द ही आपसे संपर्क करेंगे।' : 'We will get back to you soon.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-card p-8 space-y-4">
      <h2 className={`font-display text-xl font-bold text-ink mb-2${isHi ? ' font-devanagari' : ''}`}>
        {isHi ? 'संदेश भेजें' : 'Send a Message'}
      </h2>

      {[
        { key: 'name', label: isHi ? 'पूरा नाम *' : 'Full Name *' },
        { key: 'email', label: isHi ? 'ईमेल *' : 'Email *', type: 'email' },
        { key: 'phone', label: isHi ? 'मोबाइल नंबर' : 'Phone Number', type: 'tel' },
        { key: 'subject', label: isHi ? 'विषय *' : 'Subject *' },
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

      <div>
        <label className={`block text-sm font-semibold text-ink-700 mb-1.5${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'संदेश *' : 'Message *'}
        </label>
        <textarea
          rows={5}
          value={form.message}
          onChange={set('message')}
          className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-crimson resize-none"
        />
      </div>

      {error && <p className={`text-red-500 text-sm${isHi ? ' font-devanagari' : ''}`}>{error}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-crimson text-cream font-semibold py-3 rounded-lg hover:bg-crimson-600 transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? (isHi ? 'भेज रहे हैं…' : 'Sending…') : (isHi ? 'भेजें' : 'Send Message')}
      </button>
    </form>
  )
}
