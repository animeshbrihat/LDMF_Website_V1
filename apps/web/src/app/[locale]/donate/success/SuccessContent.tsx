'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function SuccessContent({ locale }: { locale: string }) {
  const searchParams = useSearchParams()
  const isHi = locale === 'hi'

  const amount = searchParams.get('amount') || ''
  const name = searchParams.get('name') || ''
  const paymentId = searchParams.get('paymentId') || ''
  const orderId = searchParams.get('orderId') || ''

  return (
    <div className="max-w-md w-full bg-white rounded-2xl shadow-card p-8 border border-cream-200 text-center">
      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className={`font-display text-2xl font-bold text-crimson mb-2${isHi ? ' font-devanagari' : ''}`}>
        {isHi ? 'दान के लिए धन्यवाद!' : 'Thank You for Your Donation!'}
      </h1>

      <p className={`text-ink-600 mb-6${isHi ? ' font-devanagari' : ''}`}>
        {isHi
          ? `${name ? `${name}, ` : ''}आपकी उदारता हमारे सामाजिक कार्यों को आगे बढ़ाने में मदद करेगी।`
          : `${name ? `${name}, ` : ''}Your support is vital in helping us empower communities through service and education.`}
      </p>

      <div className="bg-cream-50 rounded-xl p-5 mb-8 text-left space-y-3 border border-cream-200">
        <div className="flex justify-between border-b border-cream-200 pb-2 text-sm">
          <span className="text-ink-500">{isHi ? 'दानदाता' : 'Donor'}</span>
          <span className="font-semibold text-ink-800">{name || 'N/A'}</span>
        </div>
        <div className="flex justify-between border-b border-cream-200 pb-2 text-sm">
          <span className="text-ink-500">{isHi ? 'राशि' : 'Amount'}</span>
          <span className="font-bold text-crimson">₹{Number(amount).toLocaleString('en-IN')}</span>
        </div>
        <div className="flex justify-between border-b border-cream-200 pb-2 text-xs">
          <span className="text-ink-500">{isHi ? 'भुगतान आईडी' : 'Payment ID'}</span>
          <span className="font-mono text-ink-600 break-all">{paymentId}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-ink-500">{isHi ? 'ऑर्डर आईडी' : 'Order ID'}</span>
          <span className="font-mono text-ink-600 break-all">{orderId}</span>
        </div>
      </div>

      <Link
        href={`/${locale}`}
        className="inline-block w-full bg-crimson text-cream font-bold py-3 rounded-lg hover:bg-crimson-800 transition-colors shadow-sm"
      >
        {isHi ? 'मुख्य पृष्ठ पर जाएं' : 'Back to Home'}
      </Link>
    </div>
  )
}
