import type { Metadata } from 'next'
import SiteLayout from '@/components/SiteLayout'
import VolunteerForm from './VolunteerForm'

export const metadata: Metadata = {
  title: 'Volunteer | Lagni Devi Memorial Foundation',
  description: 'Join us as a volunteer and help serve communities with Lagni Devi Memorial Foundation.',
}

export default function VolunteerPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'स्वयंसेवक बनें' : 'Volunteer With Us'}
            </h1>
            <p className={`text-cream-300 mt-4 text-lg max-w-xl mx-auto${isHi ? ' font-devanagari' : ''}`}>
              {isHi
                ? 'अपना समय और कौशल दें और हमारे समुदाय में बदलाव लाएं।'
                : 'Give your time and skills to make a difference in our community.'}
            </p>
          </div>
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
          <VolunteerForm isHi={isHi} />
        </div>
      </div>
    </SiteLayout>
  )
}
