import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Highlights & Milestones | Lagni Devi Memorial Foundation',
  description: 'Key milestones in the journey of Lagni Devi Memorial Foundation.',
}

export default async function HighlightsPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  const highlights = await webApi.highlights()
  const sorted = (highlights ?? []).sort((a, b) => a.sortOrder - b.sortOrder)

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'मील के पत्थर' : 'Highlights & Milestones'}
            </h1>
            <p className={`text-cream-300 mt-4${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'हमारी यात्रा के प्रमुख पड़ाव' : 'Key moments in our journey'}
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          {sorted.length === 0 ? (
            <p className="text-center text-ink-400 py-16">{isHi ? 'कोई माइलस्टोन नहीं।' : 'No milestones yet.'}</p>
          ) : (
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-crimson-100" />

              <div className="space-y-10">
                {sorted.map((hl, i) => (
                  <div key={hl.id} className="relative flex gap-6">
                    {/* Year bubble */}
                    <div className="flex-shrink-0 w-16 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-crimson flex items-center justify-center text-cream font-display font-bold text-sm shadow-md z-10 relative">
                        {hl.year}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-white rounded-xl shadow-card p-6 mb-2">
                      {hl.image && (
                        <div className="aspect-video overflow-hidden rounded-lg mb-4">
                          <img src={hl.image} alt={hl.title} className="w-full h-full object-cover" />
                        </div>
                      )}
                      <h3 className={`font-display text-xl font-bold text-crimson mb-2${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? hl.titleHi : hl.title}
                      </h3>
                      <p className={`text-ink-600 text-sm leading-relaxed${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? hl.descriptionHi : hl.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </SiteLayout>
  )
}
