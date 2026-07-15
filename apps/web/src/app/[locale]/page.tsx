import { getTranslations } from 'next-intl/server'
import { Navbar, Footer, Button, Card, CardBody, Badge } from '@ldmf/ui'
import { webApi } from '@/lib/api'

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Updates', href: '/updates' },
  { label: 'Free Courses', href: '/courses' },
  { label: 'Activities', href: '/activities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Events', href: '/events' },
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
]

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Free Courses', href: '/courses' },
  { label: 'Photo Gallery', href: '/gallery' },
  { label: 'Donate', href: '/donate' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Contact', href: '/contact' },
]

export default async function HomePage({
  params: { locale },
}: {
  params: { locale: string }
}) {
  const t = await getTranslations('home')
  const isHi = locale === 'hi'

  const [home, news, events, courses, albums] = await Promise.all([
    webApi.home(),
    webApi.news(3),
    webApi.events(true),
    webApi.courses(),
    webApi.albums(),
  ])

  const keyNumbers = home?.keyNumbers ?? [
    { value: '500+', label: 'Students Helped', labelHi: 'छात्रों की मदद' },
    { value: '10', label: 'Districts Reached', labelHi: 'जिलों तक पहुँच' },
    { value: '15', label: 'Free Courses', labelHi: 'निःशुल्क पाठ्यक्रम' },
    { value: '5', label: 'Years of Service', labelHi: 'वर्षों की सेवा' },
  ]

  const heroHeading = isHi ? (home?.heroHeadingHi || t('hero.heading')) : (home?.heroHeading || t('hero.heading'))
  const heroSubheading = isHi ? (home?.heroSubheadingHi || t('hero.subheading')) : (home?.heroSubheading || t('hero.subheading'))

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar links={NAV_LINKS} />

      {/* Hero */}
      <section className="relative bg-crimson overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #C7A046 0, #C7A046 1px, transparent 0, transparent 50%)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 text-center">
          <Badge variant="gold" className="mb-6 text-sm px-4 py-1">
            Lagni Devi Memorial Foundation
          </Badge>
          <h1 className={`font-display text-4xl sm:text-5xl md:text-6xl font-bold text-cream mb-6 leading-tight${isHi ? ' font-devanagari' : ''}`}>
            {heroHeading}
          </h1>
          <p className={`text-cream-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed${isHi ? ' font-devanagari' : ''}`}>
            {heroSubheading}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href="/donate">{t('hero.cta_donate')}</a>
            </Button>
            <Button size="lg" variant="outline" className="border-cream text-cream hover:bg-cream hover:text-crimson" asChild>
              <a href="/about">{t('hero.cta_learn')}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission pillars */}
      <section className="bg-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-crimson mb-12">{t('mission.title')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { key: 'pillar_remember', icon: '🕯️', desc: isHi ? 'कहानियों, स्मारकों और सांस्कृतिक संरक्षण के माध्यम से विरासत को जीवित रखना।' : 'Keeping the legacy alive through stories, memorials, and cultural preservation.' },
              { key: 'pillar_honour', icon: '🙏', desc: isHi ? 'सेवा और सामुदायिक उत्थान के लिए समर्पित जीवन का सम्मान करना।' : 'Celebrating lives dedicated to service and community upliftment.' },
              { key: 'pillar_serve', icon: '🤝', desc: isHi ? 'पूरे क्षेत्र में निःशुल्क शिक्षा, स्वास्थ्य शिविर और सामुदायिक कार्यक्रम।' : 'Free education, health camps, and community programs across the region.' },
            ].map((pillar) => (
              <div key={pillar.key} className="flex flex-col items-center p-6">
                <div className="text-5xl mb-4">{pillar.icon}</div>
                <h3 className={`font-display text-xl font-bold text-crimson mb-3${isHi ? ' font-devanagari' : ''}`}>
                  {t(`mission.${pillar.key as 'pillar_remember' | 'pillar_honour' | 'pillar_serve'}`)}
                </h3>
                <p className={`text-ink-500 text-sm leading-relaxed${isHi ? ' font-devanagari' : ''}`}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key numbers */}
      <section className="bg-ink py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {keyNumbers.map((stat, i) => (
              <div key={i}>
                <div className="font-display text-4xl font-bold text-gold mb-2">{stat.value}</div>
                <div className={`text-cream-300 text-sm${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? stat.labelHi : stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      {news && news.length > 0 && (
        <section className="bg-cream-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display text-3xl font-bold text-crimson">{t('news.title')}</h2>
              <a href="/updates" className="text-crimson text-sm font-medium hover:underline">
                {isHi ? 'सभी देखें →' : 'View All →'}
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((post) => (
                <a key={post.id} href={`/updates/${post.slug}`} className="group block">
                  <Card hover className="h-full">
                    {post.coverImage ? (
                      <div className="aspect-video overflow-hidden rounded-t-xl">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video bg-crimson-50 rounded-t-xl flex items-center justify-center">
                        <span className="text-crimson text-4xl">📰</span>
                      </div>
                    )}
                    <CardBody>
                      {post.publishedAt && (
                        <p className="text-xs text-ink-400 mb-2">
                          {new Date(post.publishedAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      )}
                      <h3 className={`font-display text-lg font-bold text-ink group-hover:text-crimson transition-colors leading-snug${isHi ? ' font-devanagari' : ''}`}>
                        {isHi ? post.titleHi : post.title}
                      </h3>
                      <p className="text-crimson text-sm mt-3 font-medium">{t('news.read_more')} →</p>
                    </CardBody>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      {events && events.length > 0 && (
        <section className="bg-cream py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display text-3xl font-bold text-crimson">{t('events.title')}</h2>
              <a href="/events" className="text-crimson text-sm font-medium hover:underline">
                {isHi ? 'सभी देखें →' : 'View All →'}
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.slice(0, 3).map((event) => (
                <Card key={event.id} className="overflow-hidden">
                  {event.bannerImage ? (
                    <div className="aspect-video overflow-hidden">
                      <img src={event.bannerImage} alt={event.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gold-50 flex items-center justify-center">
                      <span className="text-4xl">📅</span>
                    </div>
                  )}
                  <CardBody>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="gold" className="text-xs">
                        {new Date(event.date).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' })}
                      </Badge>
                      {event.location && <span className="text-xs text-ink-400">📍 {event.location}</span>}
                    </div>
                    <h3 className={`font-display text-lg font-bold text-ink leading-snug${isHi ? ' font-devanagari' : ''}`}>
                      {isHi ? event.titleHi : event.title}
                    </h3>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Free Courses */}
      {courses && courses.filter(c => c.isActive).length > 0 && (
        <section className="bg-ink py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display text-3xl font-bold text-gold">{t('courses.title')}</h2>
              <a href="/courses" className="text-gold text-sm font-medium hover:underline">
                {isHi ? 'सभी देखें →' : 'View All →'}
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.filter(c => c.isActive).slice(0, 3).map((course) => (
                <div key={course.id} className="bg-ink-700 rounded-xl overflow-hidden border border-ink-600 hover:border-gold transition-colors group">
                  {course.bannerImage ? (
                    <div className="aspect-video overflow-hidden">
                      <img src={course.bannerImage} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  ) : (
                    <div className="aspect-video bg-ink-600 flex items-center justify-center">
                      <span className="text-4xl">📚</span>
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className={`font-display text-lg font-bold text-cream mb-2 leading-snug${isHi ? ' font-devanagari' : ''}`}>
                      {isHi ? course.titleHi : course.title}
                    </h3>
                    <p className={`text-ink-300 text-sm leading-relaxed mb-4 line-clamp-2${isHi ? ' font-devanagari' : ''}`}>
                      {isHi ? course.descriptionHi : course.description}
                    </p>
                    {course.googleFormUrl ? (
                      <a
                        href={course.googleFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-gold text-ink text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gold-400 transition-colors"
                      >
                        {t('courses.enroll')}
                      </a>
                    ) : (
                      <a href="/courses" className="inline-block bg-gold text-ink text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gold-400 transition-colors">
                        {t('courses.enroll')}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Photo Gallery preview */}
      {albums && albums.length > 0 && (
        <section className="bg-cream-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display text-3xl font-bold text-crimson">{t('gallery.title')}</h2>
              <a href="/gallery" className="text-crimson text-sm font-medium hover:underline">
                {t('gallery.view_all')} →
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {albums.slice(0, 8).map((album) => (
                <a key={album.id} href={`/gallery/${album.id}`} className="group relative aspect-square overflow-hidden rounded-xl bg-cream-200">
                  {album.coverImage ? (
                    <img
                      src={album.coverImage}
                      alt={album.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl">🖼️</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <p className={`text-cream text-sm font-semibold leading-tight${isHi ? ' font-devanagari' : ''}`}>
                      {isHi ? album.nameHi : album.name}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Donate CTA */}
      <section className="bg-gold py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className={`font-display text-3xl font-bold text-ink mb-4${isHi ? ' font-devanagari' : ''}`}>{t('donate.title')}</h2>
          <p className={`text-ink-600 mb-8 leading-relaxed${isHi ? ' font-devanagari' : ''}`}>{t('donate.body')}</p>
          <Button size="lg" variant="primary" asChild>
            <a href="/donate">{t('donate.cta')}</a>
          </Button>
        </div>
      </section>

      <Footer
        quickLinks={QUICK_LINKS}
        socialLinks={[
          { label: 'Facebook', href: '#' },
          { label: 'Instagram', href: '#' },
          { label: 'YouTube', href: '#' },
        ]}
      />
    </div>
  )
}
