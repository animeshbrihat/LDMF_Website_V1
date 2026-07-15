import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

type Props = { params: { locale: string; id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await webApi.activity(params.id)
  if (!a) return {}
  return { title: `${a.title} | LDMF`, description: a.description?.slice(0, 160) }
}

export default async function ActivityDetailPage({ params: { locale, id } }: Props) {
  const activity = await webApi.activity(id)
  if (!activity) notFound()

  const isHi = locale === 'hi'

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        {activity.coverImage && (
          <div className="w-full h-64 sm:h-96 overflow-hidden">
            <img src={activity.coverImage} alt={activity.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <a href="/activities" className="text-crimson text-sm font-medium hover:underline mb-6 inline-block">
            ← {isHi ? 'वापस जाएं' : 'Back to Activities'}
          </a>
          {activity.date && (
            <p className="text-ink-400 text-sm mb-3">
              📅 {new Date(activity.date).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          )}
          <h1 className={`font-display text-3xl sm:text-4xl font-bold text-ink mb-6 leading-tight${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? activity.titleHi : activity.title}
          </h1>
          <p className={`text-ink-600 text-lg leading-relaxed mb-10${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? activity.descriptionHi : activity.description}
          </p>
          {activity.images && activity.images.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-bold text-crimson mb-4">{isHi ? 'तस्वीरें' : 'Photos'}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activity.images.map((img: string, i: number) => (
                  <div key={i} className="aspect-square overflow-hidden rounded-lg">
                    <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-200" />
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
