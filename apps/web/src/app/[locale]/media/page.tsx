import type { Metadata } from 'next'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Media Coverage | Lagni Devi Memorial Foundation',
}

const MEDIA = [
  { outlet: 'Dainik Jagran', headline: 'LDMF conducts free education camp for 200+ students in Azamgarh', date: 'October 2024', url: '#' },
  { outlet: 'Amar Ujala', headline: 'Foundation in memory of Lagni Devi reaches 10 districts with free programs', date: 'August 2024', url: '#' },
  { outlet: 'Hindustan', headline: 'Women\'s skill development program empowers 300 women in rural UP', date: 'May 2024', url: '#' },
  { outlet: 'The Hindu', headline: 'Grassroots foundation bridges education gap in eastern Uttar Pradesh', date: 'March 2024', url: '#' },
  { outlet: 'Navbharat Times', headline: 'नि:शुल्क स्वास्थ्य शिविर में 500 से अधिक ग्रामीणों का उपचार', date: 'January 2024', url: '#' },
]

export default function MediaPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'मीडिया कवरेज' : 'Media Coverage'}
            </h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">
          {MEDIA.map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl shadow-card p-6 flex items-start gap-5 hover:shadow-card-hover transition-shadow block"
            >
              <div className="w-16 h-16 bg-cream-100 border border-cream-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📰</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-crimson-50 text-crimson text-xs font-semibold px-2 py-0.5 rounded">{item.outlet}</span>
                  <span className="text-ink-400 text-xs">{item.date}</span>
                </div>
                <p className="font-display text-ink font-bold leading-snug group-hover:text-crimson transition-colors">{item.headline}</p>
              </div>
              <span className="text-ink-300 text-xl flex-shrink-0 group-hover:text-crimson transition-colors">↗</span>
            </a>
          ))}
        </div>
      </div>
    </SiteLayout>
  )
}
