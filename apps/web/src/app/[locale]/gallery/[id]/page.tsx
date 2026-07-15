import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'
import PhotoLightbox from './PhotoLightbox'

type Props = { params: { locale: string; id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const album = await webApi.album(params.id)
  if (!album) return {}
  return { title: `${album.name} | Gallery | LDMF` }
}

export default async function AlbumPage({ params: { locale, id } }: Props) {
  const album = await webApi.album(id)
  if (!album) notFound()

  const isHi = locale === 'hi'
  const photos = (album.photos ?? []).sort((a: any, b: any) => a.sortOrder - b.sortOrder)

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <a href="/gallery" className="text-cream-300 text-sm hover:text-cream mb-4 inline-block">← {isHi ? 'गैलरी' : 'Gallery'}</a>
            <h1 className={`font-display text-3xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? album.nameHi : album.name}
            </h1>
            <p className="text-cream-300 text-sm mt-1">{photos.length} {isHi ? 'तस्वीरें' : 'photos'}</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <PhotoLightbox photos={photos} isHi={isHi} />
        </div>
      </div>
    </SiteLayout>
  )
}
