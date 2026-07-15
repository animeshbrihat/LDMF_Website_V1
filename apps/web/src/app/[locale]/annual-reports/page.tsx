import type { Metadata } from 'next'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Annual Reports | Lagni Devi Memorial Foundation',
}

const REPORTS = [
  { year: '2023–24', title: 'Annual Report 2023-24', description: 'Activities, financials, and impact report for FY 2023-24.', size: '2.4 MB', available: false },
  { year: '2022–23', title: 'Annual Report 2022-23', description: 'Activities, financials, and impact report for FY 2022-23.', size: '1.8 MB', available: false },
  { year: '2021–22', title: 'Annual Report 2021-22', description: 'Activities, financials, and impact report for FY 2021-22.', size: '1.2 MB', available: false },
  { year: '2020–21', title: 'Annual Report 2020-21', description: 'Our first year of operations. Programs launched and initial impact.', size: '900 KB', available: false },
]

export default function AnnualReportsPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'वार्षिक रिपोर्ट' : 'Annual Reports'}
            </h1>
            <p className={`text-cream-300 mt-4${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'हमारी पारदर्शिता और जवाबदेही के प्रति प्रतिबद्धता' : 'Our commitment to transparency and accountability'}
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">
          {REPORTS.map((r) => (
            <div key={r.year} className="bg-white rounded-xl shadow-card p-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-crimson-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">📄</span>
                </div>
                <div>
                  <p className="font-display font-bold text-ink">{r.title}</p>
                  <p className={`text-ink-500 text-sm mt-0.5${isHi ? ' font-devanagari' : ''}`}>{r.description}</p>
                  <p className="text-ink-400 text-xs mt-1">PDF · {r.size}</p>
                </div>
              </div>
              {r.available ? (
                <a
                  href="#"
                  className="flex-shrink-0 bg-crimson text-cream text-sm font-semibold px-4 py-2 rounded-lg hover:bg-crimson-600 transition-colors"
                >
                  {isHi ? 'डाउनलोड' : 'Download'}
                </a>
              ) : (
                <span className="flex-shrink-0 bg-cream-200 text-ink-400 text-xs px-4 py-2 rounded-lg">
                  {isHi ? 'जल्द उपलब्ध' : 'Coming Soon'}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </SiteLayout>
  )
}
