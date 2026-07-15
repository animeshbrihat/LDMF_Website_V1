import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'
import DonateForm from './DonateForm'

export const metadata: Metadata = {
  title: 'Donate | Lagni Devi Memorial Foundation',
  description: 'Support the mission of Lagni Devi Memorial Foundation with your donation.',
}

export default async function DonatePage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  const [home, donors] = await Promise.all([
    webApi.home(),
    webApi.wallDonors(),
  ])

  const bankDetails = home?.bankDetails ?? ''

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        {/* Hero */}
        <section className="bg-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream mb-4${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'दान करें' : 'Make a Donation'}
            </h1>
            <p className={`text-cream-300 text-lg max-w-xl mx-auto${isHi ? ' font-devanagari' : ''}`}>
              {isHi
                ? 'आपका दान एक बच्चे की शिक्षा बदल सकता है।'
                : 'Your donation can change a child\'s education and a family\'s future.'}
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Donation form */}
          <DonateForm isHi={isHi} />

          {/* Bank & UPI details */}
          <div className="space-y-6">
            {/* Bank transfer */}
            {bankDetails && (
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className={`font-display text-lg font-bold text-crimson mb-4${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'बैंक ट्रांसफर' : 'Bank Transfer'}
                </h2>
                <pre className="text-ink-600 text-sm leading-relaxed whitespace-pre-wrap font-body">{bankDetails}</pre>
              </div>
            )}

            {/* UPI */}
            {home?.upiQrImage ? (
              <div className="bg-white rounded-2xl shadow-card p-6 text-center">
                <h2 className={`font-display text-lg font-bold text-crimson mb-4${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'UPI से भुगतान करें' : 'Pay via UPI'}
                </h2>
                <img src={home.upiQrImage} alt="UPI QR Code" className="w-48 h-48 mx-auto rounded-lg" />
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-card p-6 text-center">
                <h2 className={`font-display text-lg font-bold text-crimson mb-3${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'UPI से भुगतान करें' : 'Pay via UPI'}
                </h2>
                <div className="w-40 h-40 mx-auto bg-cream-200 rounded-lg flex items-center justify-center">
                  <p className="text-ink-400 text-xs">{isHi ? 'QR कोड जल्द उपलब्ध' : 'QR Code coming soon'}</p>
                </div>
                <p className="text-ink-500 text-sm mt-3">UPI ID: <span className="font-medium text-ink">ldmf@sbi</span></p>
              </div>
            )}

            {/* 80G note */}
            <div className="bg-gold-50 border border-gold-200 rounded-xl p-4">
              <p className="text-ink-600 text-sm leading-relaxed">
                <span className="font-semibold">80G Tax Benefit:</span>{' '}
                {isHi
                  ? 'हमारा फाउंडेशन धारा 80G के तहत पंजीकृत है। आपका दान आयकर कटौती के लिए पात्र है।'
                  : 'Our foundation is registered under Section 80G. Your donation is eligible for income tax deduction. A receipt will be emailed to you.'}
              </p>
            </div>
          </div>
        </div>

        {/* Wall of Donors */}
        {donors && donors.length > 0 && (
          <section className="bg-ink py-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className={`font-display text-3xl font-bold text-gold text-center mb-10${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'दानदाताओं की दीवार' : 'Wall of Donors'}
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {donors.map((d: any) => (
                  <div key={d.id} className="bg-ink-700 border border-ink-600 rounded-full px-4 py-2">
                    <p className="text-cream text-sm font-medium">{d.donorName}</p>
                    {d.amount && <p className="text-gold text-xs text-center">₹{d.amount.toLocaleString('en-IN')}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </SiteLayout>
  )
}
