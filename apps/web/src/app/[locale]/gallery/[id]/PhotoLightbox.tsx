'use client'

import { useState } from 'react'

interface Photo {
  id: string
  cloudinaryUrl: string
  caption: string | null
  captionHi: string | null
  sortOrder: number
}

export default function PhotoLightbox({ photos, isHi }: { photos: Photo[]; isHi: boolean }) {
  const [open, setOpen] = useState<number | null>(null)

  if (photos.length === 0) {
    return (
      <p className="text-center text-ink-400 py-16">
        {isHi ? 'इस एल्बम में कोई तस्वीर नहीं।' : 'No photos in this album yet.'}
      </p>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            onClick={() => setOpen(i)}
            className="group relative aspect-square overflow-hidden rounded-lg bg-cream-200 focus:outline-none focus:ring-2 focus:ring-crimson"
          >
            <img
              src={photo.cloudinaryUrl}
              alt={photo.caption ?? ''}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            {(photo.caption || photo.captionHi) && (
              <div className="absolute inset-0 bg-ink/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                <p className={`text-cream text-xs leading-tight${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? photo.captionHi : photo.caption}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 bg-ink/90 z-50 flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute top-4 right-4 text-cream text-3xl font-bold hover:text-gold"
            onClick={() => setOpen(null)}
          >
            ✕
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-cream text-4xl hover:text-gold disabled:opacity-30"
            onClick={(e) => { e.stopPropagation(); setOpen(o => (o! > 0 ? o! - 1 : o)) }}
            disabled={open === 0}
          >
            ‹
          </button>
          <div className="max-w-4xl max-h-[90vh] flex flex-col items-center gap-3" onClick={e => e.stopPropagation()}>
            <img
              src={photos[open].cloudinaryUrl}
              alt={photos[open].caption ?? ''}
              className="max-h-[80vh] max-w-full object-contain rounded-lg"
            />
            {(photos[open].caption || photos[open].captionHi) && (
              <p className={`text-cream text-sm text-center${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? photos[open].captionHi : photos[open].caption}
              </p>
            )}
            <p className="text-ink-300 text-xs">{open + 1} / {photos.length}</p>
          </div>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-cream text-4xl hover:text-gold disabled:opacity-30"
            onClick={(e) => { e.stopPropagation(); setOpen(o => (o! < photos.length - 1 ? o! + 1 : o)) }}
            disabled={open === photos.length - 1}
          >
            ›
          </button>
        </div>
      )}
    </>
  )
}
