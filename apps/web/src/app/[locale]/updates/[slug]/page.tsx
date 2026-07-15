import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

type Props = { params: { locale: string; slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await webApi.newsPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} | LDMF`,
    description: post.body?.slice(0, 160),
  }
}

export default async function NewsPostPage({ params: { locale, slug } }: Props) {
  const post = await webApi.newsPost(slug)
  if (!post) notFound()

  const isHi = locale === 'hi'

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        {post.coverImage && (
          <div className="w-full h-64 sm:h-96 overflow-hidden">
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <a href="/updates" className="text-crimson text-sm font-medium hover:underline mb-6 inline-block">← {isHi ? 'वापस जाएं' : 'Back to Updates'}</a>
          {post.publishedAt && (
            <p className="text-ink-400 text-sm mb-3">
              {new Date(post.publishedAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          )}
          <h1 className={`font-display text-3xl sm:text-4xl font-bold text-ink mb-8 leading-tight${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? post.titleHi : post.title}
          </h1>
          <div className={`prose prose-lg max-w-none text-ink-700 leading-relaxed whitespace-pre-wrap${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? post.bodyHi : post.body}
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}
