import type { Metadata } from 'next'
import SiteLayout from '@/components/SiteLayout'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact | Lagni Devi Memorial Foundation',
  description: 'Get in touch with Lagni Devi Memorial Foundation.',
}

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'संपर्क करें' : 'Contact Us'}
            </h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className={`font-display text-xl font-bold text-crimson mb-4${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'हमसे मिलें' : 'Get in Touch'}
              </h2>
              <div className="space-y-4">
                {[
                  { icon: '📍', label: isHi ? 'पता' : 'Address', value: 'Lagni Devi Memorial Foundation, Village & Post — Rampur, District — Azamgarh, Uttar Pradesh — 276001' },
                  { icon: '📞', label: isHi ? 'फोन' : 'Phone', value: '+91 98765 43210' },
                  { icon: '✉️', label: isHi ? 'ईमेल' : 'Email', value: 'contact@ldmf.org' },
                  { icon: '🕐', label: isHi ? 'कार्यालय समय' : 'Office Hours', value: isHi ? 'सोमवार – शनिवार, सुबह 9 बजे – शाम 5 बजे' : 'Monday – Saturday, 9 AM – 5 PM' },
                ].map(item => (
                  <div key={item.label} className="flex gap-3">
                    <span className="text-xl mt-0.5">{item.icon}</span>
                    <div>
                      <p className={`text-xs font-semibold text-ink-400 uppercase tracking-wide${isHi ? ' font-devanagari' : ''}`}>{item.label}</p>
                      <p className={`text-ink-700 text-sm mt-0.5${isHi ? ' font-devanagari' : ''}`}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-cream-200 rounded-xl h-48 flex items-center justify-center border border-cream-300">
              <div className="text-center text-ink-400">
                <span className="text-4xl block mb-2">🗺️</span>
                <p className="text-sm">{isHi ? 'नक्शा' : 'Azamgarh, Uttar Pradesh'}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <ContactForm isHi={isHi} />
        </div>
      </div>
    </SiteLayout>
  )
}
