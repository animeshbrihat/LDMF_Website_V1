// Shared TypeScript types — populated fully in Phase 2 with Prisma model types

export interface BilingualString {
  en: string
  hi: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

// Stub types (will be replaced by Prisma-generated types in Phase 2)

export interface NewsPost {
  id: string
  title: string
  titleHi: string
  body: string
  bodyHi: string
  coverImage: string | null
  publishedAt: Date | null
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Course {
  id: string
  title: string
  titleHi: string
  description: string
  descriptionHi: string
  googleFormUrl: string
  bannerImage: string | null
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Activity {
  id: string
  title: string
  titleHi: string
  description: string
  descriptionHi: string
  coverImage: string | null
  date: Date | null
  images: string[]
  createdAt: Date
  updatedAt: Date
}

export interface GalleryAlbum {
  id: string
  name: string
  nameHi: string
  coverImage: string | null
  photos?: GalleryPhoto[]
  createdAt: Date
  updatedAt: Date
}

export interface GalleryPhoto {
  id: string
  albumId: string
  cloudinaryUrl: string
  caption: string | null
  captionHi: string | null
  sortOrder: number
}

export interface Event {
  id: string
  title: string
  titleHi: string
  description: string
  descriptionHi: string
  date: Date
  location: string
  bannerImage: string | null
  isUpcoming: boolean
  createdAt: Date
  updatedAt: Date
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

export interface HomeContent {
  id: string
  heroHeading: string
  heroHeadingHi: string
  missionText: string
  missionTextHi: string
  keyNumbers: KeyNumber[]
}

export interface KeyNumber {
  label: string
  labelHi: string
  value: string
}

export interface Donation {
  id: string
  donorName: string
  email: string
  phone: string | null
  amount: number
  razorpayOrderId: string | null
  razorpayPaymentId: string | null
  status: 'pending' | 'success' | 'failed'
  showOnWall: boolean
  createdAt: Date
}

export interface VolunteerSubmission {
  id: string
  name: string
  email: string
  phone: string
  city: string
  skills: string
  message: string | null
  submittedAt: Date
}

export interface ContactSubmission {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string
  message: string
  submittedAt: Date
  isRead: boolean
}
