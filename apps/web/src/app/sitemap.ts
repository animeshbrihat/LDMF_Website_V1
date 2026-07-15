import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lagnidevi.org'
  const locales = ['en', 'hi']
  const routes = [
    '',
    '/about',
    '/donate',
    '/updates',
    '/courses',
    '/activities',
    '/gallery',
    '/events',
    '/highlights',
    '/volunteer',
    '/contact',
  ]

  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : 0.8,
      })
    }
  }

  return entries
}
