import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Photo Gallery | Lagni Devi Memorial Foundation',
  description: 'Photos from events, activities and programs of Lagni Devi Memorial Foundation.',
}

export default async function GalleryPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  const albums = await webApi.albums()

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'फोटो गैलरी' : 'Photo Gallery'}
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {(!albums || albums.length === 0) ? (
            <p className="text-center text-ink-400 py-16">{isHi ? 'कोई एल्बम नहीं।' : 'No albums yet.'}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {albums.map((album) => (
                <a key={album.id} href={`/gallery/${album.id}`} className="group block">
                  <div className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow">
                    <div className="aspect-video overflow-hidden bg-cream-200">
                      {album.coverImage ? (
                        <img src={album.coverImage} alt={album.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-5xl">🖼️</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h2 className={`font-display text-lg font-bold text-ink group-hover:text-crimson transition-colors${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? album.nameHi : album.name}
                      </h2>
                      {album._count && (
                        <p className="text-ink-400 text-sm mt-1">{album._count.photos} {isHi ? 'तस्वीरें' : 'photos'}</p>
                      )}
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
