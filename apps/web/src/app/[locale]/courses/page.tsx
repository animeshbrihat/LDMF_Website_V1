import type { Metadata } from 'next'
import { webApi } from '@/lib/api'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Free Courses | Lagni Devi Memorial Foundation',
  description: 'Free vocational and educational courses offered by Lagni Devi Memorial Foundation.',
}

export default async function CoursesPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  const courses = await webApi.courses()
  const active = courses?.filter(c => c.isActive) ?? []

  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'निःशुल्क पाठ्यक्रम' : 'Free Courses'}
            </h1>
            <p className={`text-cream-300 mt-4 text-lg${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'हमारे निःशुल्क व्यावसायिक और शैक्षिक पाठ्यक्रमों में नामांकन करें।' : 'Enroll in our free vocational and educational courses.'}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {active.length === 0 ? (
            <p className="text-center text-ink-400 py-16">{isHi ? 'कोई पाठ्यक्रम उपलब्ध नहीं।' : 'No courses available.'}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {active.map((course) => (
                <div key={course.id} className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow flex flex-col">
                  {course.bannerImage ? (
                    <div className="aspect-video overflow-hidden">
                      <img src={course.bannerImage} alt={course.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gold-50 flex items-center justify-center">
                      <span className="text-5xl">📚</span>
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1">
                    <h2 className={`font-display text-xl font-bold text-ink mb-3 leading-snug${isHi ? ' font-devanagari' : ''}`}>
                      {isHi ? course.titleHi : course.title}
                    </h2>
                    <p className={`text-ink-500 text-sm leading-relaxed flex-1${isHi ? ' font-devanagari' : ''}`}>
                      {isHi ? course.descriptionHi : course.description}
                    </p>
                    <div className="mt-5">
                      {course.googleFormUrl ? (
                        <a
                          href={course.googleFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-crimson text-cream text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-crimson-600 transition-colors"
                        >
                          {isHi ? 'नामांकन करें' : 'Enroll Now'}
                        </a>
                      ) : (
                        <span className="inline-block bg-cream-200 text-ink-400 text-sm px-5 py-2.5 rounded-lg">
                          {isHi ? 'जल्द उपलब्ध' : 'Coming Soon'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SiteLayout>
  )
}
