import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'
import { Badge } from '@ldmf/ui'

export const metadata: Metadata = {
  title: 'Events | Lagni Devi Memorial Foundation',
  description: 'Upcoming and past events by Lagni Devi Memorial Foundation.',
}

export default async function EventsPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  const [upcoming, past] = await Promise.all([
    webApi.events(true),
    webApi.events(false),
  ])

  const upcomingList = upcoming ?? []
  const pastList = (past ?? []).filter(e => !e.isUpcoming)

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'कार्यक्रम' : 'Events'}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
          {/* Upcoming */}
          <div>
            <h2 className={`font-display text-2xl font-bold text-crimson mb-6${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'आगामी कार्यक्रम' : 'Upcoming Events'}
            </h2>
            {upcomingList.length === 0 ? (
              <p className="text-ink-400">{isHi ? 'कोई आगामी कार्यक्रम नहीं।' : 'No upcoming events.'}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingList.map(event => <EventCard key={event.id} event={event} isHi={isHi} upcoming />)}
              </div>
            )}
          </div>

          {/* Past */}
          {pastList.length > 0 && (
            <div>
              <h2 className={`font-display text-2xl font-bold text-ink-400 mb-6${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'पिछले कार्यक्रम' : 'Past Events'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastList.map(event => <EventCard key={event.id} event={event} isHi={isHi} upcoming={false} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </SiteLayout>
  )
}

function EventCard({ event, isHi, upcoming }: { event: any; isHi: boolean; upcoming: boolean }) {
  return (
    <div className={`bg-white rounded-xl overflow-hidden shadow-card ${upcoming ? '' : 'opacity-70'}`}>
      {event.bannerImage ? (
        <div className="aspect-video overflow-hidden">
          <img src={event.bannerImage} alt={event.title} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="aspect-video bg-gold-50 flex items-center justify-center">
          <span className="text-5xl">📅</span>
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <Badge variant={upcoming ? 'gold' : 'cream'}>
            {new Date(event.date).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </Badge>
          {event.location && <span className="text-xs text-ink-400">📍 {event.location}</span>}
        </div>
        <h3 className={`font-display text-lg font-bold text-ink leading-snug${isHi ? ' font-devanagari' : ''}`}>
          {isHi ? event.titleHi : event.title}
        </h3>
        {event.description && (
          <p className={`text-ink-500 text-sm mt-2 leading-relaxed line-clamp-3${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? event.descriptionHi : event.description}
          </p>
        )}
      </div>
    </div>
  )
}
