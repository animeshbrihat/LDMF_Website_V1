import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Updates & News | Lagni Devi Memorial Foundation',
  description: 'Latest news and updates from Lagni Devi Memorial Foundation.',
}

export default async function UpdatesPage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations('home')
  const isHi = locale === 'hi'
  const news = await webApi.news(50)

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'अपडेट्स और समाचार' : 'Updates & News'}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {(!news || news.length === 0) ? (
            <p className="text-center text-ink-400 py-16">{isHi ? 'कोई पोस्ट नहीं।' : 'No posts yet.'}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((post) => (
                <a key={post.id} href={`/updates/${post.slug}`} className="group block">
                  <div className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow h-full flex flex-col">
                    {post.coverImage ? (
                      <div className="aspect-video overflow-hidden">
                        <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                    ) : (
                      <div className="aspect-video bg-crimson-50 flex items-center justify-center">
                        <span className="text-5xl">📰</span>
                      </div>
                    )}
                    <div className="p-5 flex flex-col flex-1">
                      {post.publishedAt && (
                        <p className="text-xs text-ink-400 mb-2">
                          {new Date(post.publishedAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      )}
                      <h2 className={`font-display text-lg font-bold text-ink group-hover:text-crimson transition-colors leading-snug flex-1${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? post.titleHi : post.title}
                      </h2>
                      <p className="text-crimson text-sm mt-4 font-medium">{t('news.read_more')} →</p>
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
