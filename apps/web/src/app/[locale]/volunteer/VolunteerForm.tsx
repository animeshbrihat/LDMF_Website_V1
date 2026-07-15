'use client'

import { useState } from 'react'

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'

const SKILLS = ['Teaching / Tutoring', 'Medical / Health', 'IT / Technology', 'Photography / Video', 'Event Management', 'Legal / Finance', 'Social Work', 'Other']

export default function VolunteerForm({ isHi }: { isHi: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', skills: [] as string[], message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  function toggleSkill(skill: string) {
    setForm(f => ({
      ...f,
      skills: f.skills.includes(skill) ? f.skills.filter(s => s !== skill) : [...f.skills, skill],
    }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) { setError(isHi ? 'कृपया सभी आवश्यक फील्ड भरें।' : 'Please fill all required fields.'); return }
    setStatus('submitting'); setError('')
    try {
      const res = await fetch(`${API_BASE}/volunteers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, skills: form.skills.join(', ') }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
    } catch {
      setStatus('error')
      setError(isHi ? 'सबमिट करने में त्रुटि। कृपया पुनः प्रयास करें।' : 'Submission failed. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-white rounded-2xl shadow-card p-10 text-center">
        <div className="text-6xl mb-4">🙏</div>
        <h2 className={`font-display text-2xl font-bold text-crimson mb-3${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'धन्यवाद!' : 'Thank You!'}
        </h2>
        <p className={`text-ink-500${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'आपका आवेदन प्राप्त हो गया है। हम जल्द ही आपसे संपर्क करेंगे।' : 'Your application has been received. We will contact you soon.'}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-card p-8 space-y-5">
      <h2 className={`font-display text-xl font-bold text-ink mb-2${isHi ? ' font-devanagari' : ''}`}>
        {isHi ? 'स्वयंसेवक आवेदन' : 'Volunteer Application'}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={isHi ? 'पूरा नाम *' : 'Full Name *'} value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
        <Field label={isHi ? 'ईमेल *' : 'Email *'} type="email" value={form.email} onChange={v => setForm(f => ({ ...f, email: v }))} />
        <Field label={isHi ? 'मोबाइल नंबर *' : 'Mobile Number *'} type="tel" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} />
        <Field label={isHi ? 'शहर / जिला' : 'City / District'} value={form.city} onChange={v => setForm(f => ({ ...f, city: v }))} />
      </div>

      <div>
        <label className={`block text-sm font-semibold text-ink-700 mb-2${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'कौशल (एक से अधिक चुनें)' : 'Skills (select all that apply)'}
        </label>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map(skill => (
            <button
              type="button"
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                form.skills.includes(skill)
                  ? 'bg-crimson text-cream border-crimson'
                  : 'bg-white text-ink-600 border-cream-300 hover:border-crimson'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={`block text-sm font-semibold text-ink-700 mb-1.5${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? 'संदेश' : 'Message'}
        </label>
        <textarea
          rows={4}
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          placeholder={isHi ? 'आप किस तरह योगदान देना चाहते हैं?' : 'How would you like to contribute?'}
          className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-crimson resize-none"
        />
      </div>

      {error && <p className={`text-red-500 text-sm${isHi ? ' font-devanagari' : ''}`}>{error}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-crimson text-cream font-semibold py-3 rounded-lg hover:bg-crimson-600 transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? (isHi ? 'सबमिट हो रहा है…' : 'Submitting…') : (isHi ? 'आवेदन करें' : 'Submit Application')}
      </button>
    </form>
  )
}

function Field({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink-700 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-crimson"
      />
    </div>
  )
}
