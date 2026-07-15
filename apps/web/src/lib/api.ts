const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'

async function apiFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    return res.json() as Promise<T>
  } catch {
    return null
  }
}

export interface HomeContent {
  heroHeading: string
  heroHeadingHi: string
  heroSubheading: string
  heroSubheadingHi: string
  missionText: string
  missionTextHi: string
  keyNumbers: Array<{ label: string; labelHi: string; value: string }>
  bankDetails: string
  upiQrImage: string | null
}

export interface NewsPost {
  id: string
  slug: string
  title: string
  titleHi: string
  body: string
  coverImage: string | null
  publishedAt: string | null
  isPublished: boolean
}

export interface Course {
  id: string
  title: string
  titleHi: string
  description: string
  descriptionHi: string
  googleFormUrl: string | null
  bannerImage: string | null
  isActive: boolean
}

export interface Event {
  id: string
  title: string
  titleHi: string
  description: string
  date: string
  location: string | null
  bannerImage: string | null
  isUpcoming: boolean
}

export interface Activity {
  id: string
  title: string
  titleHi: string
  description: string
  descriptionHi: string
  coverImage: string | null
  date: string | null
  images: string[]
}

export interface GalleryPhoto {
  id: string
  cloudinaryUrl: string
  caption: string | null
  captionHi: string | null
  sortOrder: number
}

export interface GalleryAlbum {
  id: string
  name: string
  nameHi: string
  coverImage: string | null
  photos?: GalleryPhoto[]
  _count?: { photos: number }
}

export interface Highlight {
  id: string
  year: number
  title: string
  titleHi: string
  description: string
  descriptionHi: string
  image: string | null
  sortOrder: number
}

export const webApi = {
  home: () => apiFetch<HomeContent>('/home'),
  news: (limit = 3) => apiFetch<NewsPost[]>(`/news?limit=${limit}`),
  newsPost: (slug: string) => apiFetch<NewsPost & { bodyHi: string }>(`/news/${slug}`),
  events: (upcoming = true) => apiFetch<Event[]>(`/events${upcoming ? '?upcoming=true' : ''}`),
  courses: () => apiFetch<Course[]>('/courses'),
  activities: () => apiFetch<Activity[]>('/activities'),
  activity: (id: string) => apiFetch<Activity>(`/activities/${id}`),
  albums: () => apiFetch<GalleryAlbum[]>('/gallery/albums'),
  album: (id: string) => apiFetch<GalleryAlbum>(`/gallery/albums/${id}`),
  highlights: () => apiFetch<Highlight[]>('/highlights'),
  wallDonors: () => apiFetch<Array<{ id: string; donorName: string; amount: number }>>('/donations/wall'),
}
