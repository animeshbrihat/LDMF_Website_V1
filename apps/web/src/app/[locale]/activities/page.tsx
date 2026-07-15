import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Activities & Programs | Lagni Devi Memorial Foundation',
  description: 'Community activities and programs by Lagni Devi Memorial Foundation.',
}

export default async function ActivitiesPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  const activities = await webApi.activities()

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'गतिविधियाँ और कार्यक्रम' : 'Activities & Programs'}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {(!activities || activities.length === 0) ? (
            <p className="text-center text-ink-400 py-16">{isHi ? 'कोई गतिविधि नहीं।' : 'No activities yet.'}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity) => (
                <a key={activity.id} href={`/activities/${activity.id}`} className="group block">
                  <div className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow h-full flex flex-col">
                    {activity.coverImage ? (
                      <div className="aspect-video overflow-hidden">
                        <img src={activity.coverImage} alt={activity.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                    ) : (
                      <div className="aspect-video bg-cream-200 flex items-center justify-center">
                        <span className="text-5xl">🤝</span>
                      </div>
                    )}
                    <div className="p-5 flex flex-col flex-1">
                      {activity.date && (
                        <p className="text-xs text-ink-400 mb-2">
                          📅 {new Date(activity.date).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      )}
                      <h2 className={`font-display text-lg font-bold text-ink group-hover:text-crimson transition-colors leading-snug flex-1${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? activity.titleHi : activity.title}
                      </h2>
                      <p className={`text-ink-500 text-sm mt-2 line-clamp-2 leading-relaxed${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? activity.descriptionHi : activity.description}
                      </p>
                      <p className="text-crimson text-sm mt-3 font-medium">{isHi ? 'और पढ़ें →' : 'Read More →'}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </SiteLayout>
  )
}
