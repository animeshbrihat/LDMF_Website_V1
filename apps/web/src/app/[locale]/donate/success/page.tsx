import { Suspense } from 'react'
import SiteLayout from '@/components/SiteLayout'
import SuccessContent from './SuccessContent'

export const metadata = {
  title: 'Donation Successful | Lagni Devi Memorial Foundation',
}

export default function DonateSuccessPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen py-16 flex flex-col justify-center items-center px-4">
        <Suspense fallback={
          <div className="max-w-md w-full bg-white rounded-2xl shadow-card p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse" />
            <div className="h-6 bg-cream-200 rounded w-3/4 mx-auto mb-4 animate-pulse" />
            <div className="h-4 bg-cream-200 rounded w-full mb-2 animate-pulse" />
          </div>
        }>
          <SuccessContent locale={locale} />
        </Suspense>
      </div>
    </SiteLayout>
  )
}
