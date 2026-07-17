import { Footer, Navbar } from '@ldmf/ui'
import { getTranslations } from 'next-intl/server'
import { webApi } from '@/lib/api'

const FALLBACK_NUMBERS = [
  { value: '500+', label: 'Students supported', labelHi: 'सहायता प्राप्त विद्यार्थी' },
  { value: '10',   label: 'Districts reached',  labelHi: 'जिले जहाँ पहुँचे'         },
  { value: '15',   label: 'Free programmes',    labelHi: 'निःशुल्क कार्यक्रम'       },
  { value: '5',    label: 'Years of service',   labelHi: 'सेवा के वर्ष'             },
]

function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`photo-placeholder relative isolate overflow-hidden flex items-center justify-center ${className}`}
      aria-label={`${label} photo`}
      role="img"
    >
      <span className="relative z-10 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
        {label}
      </span>
    </div>
  )
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations('home')
  const isHi = locale === 'hi'
  const p = (href: string) => `/${locale}${href}`

  const [home, news, events, courses, albums] = await Promise.all([
    webApi.home(), webApi.news(3), webApi.events(true), webApi.courses(), webApi.albums(),
  ])

  const numbers       = home?.keyNumbers ?? FALLBACK_NUMBERS
  const heroHeading   = isHi ? (home?.heroHeadingHi   || t('hero.heading'))    : (home?.heroHeading   || t('hero.heading'))
  const heroSubhd     = isHi ? (home?.heroSubheadingHi || t('hero.subheading')) : (home?.heroSubheading || t('hero.subheading'))
  const activeCourses = courses?.filter(c => c.isActive).slice(0, 3) ?? []

  const navLinks = [
    ['About', '/about'], ['Our work', '/activities'], ['Stories', '/updates'],
    ['Gallery', '/gallery'], ['Get involved', '/volunteer'],
  ].map(([label, href]) => ({ label, href: p(href) }))

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF6F1] text-ink">

      {/* ── Announcement bar ─────────────────────────────── */}
      <div className="bg-crimson px-4 py-2 text-center text-[11px] font-semibold tracking-[0.1em] text-cream-100">
        {isHi
          ? <>निःशुल्क कंप्यूटर कौशल पाठ्यक्रम — प्रवेश खुला है। <a href={p('/courses')} className="underline underline-offset-2">अभी आवेदन करें →</a></>
          : <>Free Computer Skills course — admissions open now. <a href={p('/courses')} className="underline underline-offset-2">Apply now →</a></>}
      </div>

      <Navbar links={navLinks} locale={isHi ? 'hi' : 'en'} donateHref={p('/donate')} />

      <main>

        {/* ── 1. HERO — warm split layout ──────────────────── */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 py-16 lg:grid-cols-[1fr_420px] lg:gap-16 lg:py-24">

              {/* Copy */}
              <div>
                <p className="animate-rise section-kicker mb-6">
                  {isHi ? 'लगनी देवी मेमोरियल फाउंडेशन · स्था. 2019' : 'Lagni Devi Memorial Foundation · Est. 2019'}
                </p>
                <h1 className={`animate-rise animation-delay-100 font-display text-5xl font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl${isHi ? ' font-devanagari leading-tight' : ''}`}>
                  {isHi
                    ? <><span className="text-crimson">उनकी स्मृति में।</span><br />उनके लोगों के लिए।</>
                    : <><span className="text-crimson">In Her Memory.</span><br />For Her People.</>}
                </h1>
                <p className={`animate-rise animation-delay-200 mt-6 max-w-lg text-base leading-8 text-ink-500 sm:text-lg${isHi ? ' font-devanagari' : ''}`}>
                  {heroSubhd}
                </p>
                <div className="animate-rise animation-delay-300 mt-9 flex flex-wrap gap-3">
                  <a href={p('/donate')} className={`rounded-lg bg-crimson px-6 py-3.5 text-sm font-bold text-cream shadow-sm transition hover:-translate-y-0.5 hover:bg-crimson-600 hover:shadow-md${isHi ? ' font-devanagari' : ''}`}>
                    {t('hero.cta_donate')} ↗
                  </a>
                  <a href={p('/about')} className={`rounded-lg border border-ink-200 bg-transparent px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-[#FAF6F1] hover:border-ink-300${isHi ? ' font-devanagari' : ''}`}>
                    {t('hero.cta_learn')}
                  </a>
                </div>

                {/* Inline trust strip */}
                <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-cream-200 pt-8">
                  {numbers.map((s, i) => (
                    <div key={i}>
                      <p className="font-display text-2xl font-bold text-crimson">{s.value}</p>
                      <p className={`mt-0.5 text-xs font-semibold uppercase tracking-wide text-ink-400${isHi ? ' font-devanagari normal-case tracking-normal text-sm' : ''}`}>
                        {isHi ? s.labelHi : s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photo frame */}
              <div className="animate-photo-reveal relative hidden lg:block">
                <div className="absolute -inset-4 rounded-[2.5rem] border border-gold-200" />
                <Placeholder
                  label={isHi ? 'फाउंडेशन की कहानी' : 'Foundation story'}
                  className="aspect-[4/5] rounded-t-[10rem] rounded-b-2xl border-8 border-white shadow-card-hover"
                />
                {/* Floating quote */}
                <div className="absolute -bottom-8 -left-8 max-w-[220px] rounded-2xl bg-white p-5 shadow-card-hover">
                  <p className="font-display text-3xl leading-none text-crimson">"</p>
                  <p className={`mt-1 text-sm leading-6 text-ink-600${isHi ? ' font-devanagari' : ''}`}>
                    {isHi ? 'सेवा में ही सबसे सुंदर स्मृति है।' : 'Service is the most beautiful form of remembrance.'}
                  </p>
                </div>
                {/* Year badge */}
                <div className="absolute -top-4 -right-3 rounded-xl bg-gold px-4 py-2 shadow-sm">
                  <p className="font-display text-sm font-bold text-ink">LDMF · 2019</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. STORY — about Lagni Devi ──────────────────── */}
        <section className="bg-[#FAF6F1] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

            {/* Photo */}
            <div className="relative">
              <Placeholder
                label={isHi ? 'लगनी देवी का चित्र' : 'Lagni Devi portrait'}
                className="aspect-[4/5] rounded-[8rem_2rem_2rem_2rem]"
              />
              <div className="absolute -bottom-4 -right-4 rounded-2xl border border-gold-300 bg-white px-5 py-4 shadow-card sm:-right-6">
                <p className="font-display text-base font-bold text-ink">
                  {isHi ? 'लगनी देवी' : 'Lagni Devi'}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                  {isHi ? '१९५५ – २०१८' : '1955 – 2018'}
                </p>
              </div>
            </div>

            {/* Text */}
            <div>
              <p className="section-kicker">{isHi ? 'हमारी विरासत' : 'Our legacy'}</p>
              <h2 className={`mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                {isHi
                  ? 'याद रखने से आगे,\nबदलाव की ओर।'
                  : 'Beyond remembrance,\ntowards real change.'}
              </h2>
              <p className={`mt-6 max-w-xl text-base leading-8 text-ink-500${isHi ? ' font-devanagari' : ''}`}>
                {isHi
                  ? 'लगनी देवी मेमोरियल फाउंडेशन करुणा और सामुदायिक जिम्मेदारी की विरासत को ठोस अवसरों में बदलता है — ताकि लोग सीख सकें, आगे बढ़ सकें और समृद्ध हो सकें।'
                  : 'Lagni Devi Memorial Foundation turns a legacy of compassion and community responsibility into meaningful opportunities for people to learn, grow and thrive.'}
              </p>
              <div className="mt-9 grid grid-cols-3 gap-5">
                {([
                  ['01', isHi ? 'सीखना' : 'Learn'],
                  ['02', isHi ? 'सेवा'   : 'Serve'],
                  ['03', isHi ? 'साथ'    : 'Together'],
                ] as const).map(([n, l]) => (
                  <div key={n} className="border-t-2 border-gold pt-3">
                    <p className="font-display text-lg text-gold-600">{n}</p>
                    <p className={`mt-1 font-semibold text-ink${isHi ? ' font-devanagari' : ''}`}>{l}</p>
                  </div>
                ))}
              </div>
              <a href={p('/about')} className={`mt-10 inline-flex items-center gap-2 border-b border-crimson pb-1.5 text-sm font-bold text-crimson transition-all hover:gap-4${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'हमारी कहानी जानें' : 'Discover our story'} →
              </a>
            </div>
          </div>
        </section>

        {/* ── 3. WHAT WE DO ────────────────────────────────── */}
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="section-kicker">{isHi ? 'हम क्या करते हैं' : 'What we do'}</p>
                <h2 className={`mt-4 font-display text-4xl font-bold text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'लोगों के साथ, लोगों के लिए।' : 'With people, for people.'}
                </h2>
              </div>
              <a href={p('/activities')} className={`shrink-0 text-sm font-bold text-crimson underline decoration-gold decoration-2 underline-offset-4 hover:decoration-crimson${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'सभी पहल देखें' : 'Explore all initiatives'} →
              </a>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {([
                [isHi ? 'शिक्षा'          : 'Education',      isHi ? 'मुफ्त शिक्षा और कौशल विकास से नए अवसर।'          : 'Free learning and skills that open doors.',          '✦'],
                [isHi ? 'सामुदायिक सेवा'  : 'Community care', isHi ? 'सम्मान, सहायता और एकजुटता की पहलें।'              : 'Initiatives built on dignity, care and solidarity.',  '◌'],
                [isHi ? 'विरासत'          : 'Legacy',         isHi ? 'यादों को प्रेरणा और कार्य में बदलना।'             : 'Turning remembrance into living inspiration.',        '⌁'],
              ] as const).map(([title, body, mark], i) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-cream-200 bg-[#FAF6F1] p-7 transition duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-card"
                >
                  <span className="font-display text-4xl text-gold-500">{mark}</span>
                  <h3 className={`mt-12 font-display text-2xl font-bold text-ink transition group-hover:text-crimson${isHi ? ' font-devanagari' : ''}`}>
                    {title}
                  </h3>
                  <p className={`mt-3 leading-7 text-ink-500${isHi ? ' font-devanagari' : ''}`}>{body}</p>
                  <span className="mt-7 block text-sm font-bold text-gold-600">0{i + 1} →</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. NEWS ──────────────────────────────────────── */}
        <section className="bg-[#FAF6F1] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-end justify-between gap-5">
              <div>
                <p className="section-kicker">{isHi ? 'कहानी और प्रभाव' : 'Stories & impact'}</p>
                <h2 className={`mt-4 font-display text-4xl font-bold text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'जमीनी बदलाव की खबरें।' : 'Stories of change, close to the ground.'}
                </h2>
              </div>
              <a href={p('/updates')} className={`hidden shrink-0 text-sm font-bold text-crimson sm:block${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'सभी अपडेट' : 'All updates'} →
              </a>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {(news?.length ? news : [null, null, null]).slice(0, 3).map((post, i) => (
                <a
                  key={post?.id ?? i}
                  href={post ? p(`/updates/${post.slug}`) : p('/updates')}
                  className={`group block ${i === 0 ? 'lg:col-span-2' : ''}`}
                >
                  <div className="overflow-hidden rounded-2xl bg-cream-200 shadow-sm">
                    <Placeholder
                      label={post ? (isHi ? post.titleHi : post.title) : (isHi ? 'जल्द ही नई कहानी' : 'A new story soon')}
                      className={i === 0 ? 'aspect-[16/9]' : 'aspect-[16/9]'}
                    />
                  </div>
                  <div className="pt-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-gold-600">
                      {post?.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                        : isHi ? 'फाउंडेशन जर्नल' : 'Foundation journal'}
                    </p>
                    <h3 className={`mt-2 font-display text-xl font-bold leading-snug text-ink transition group-hover:text-crimson${isHi ? ' font-devanagari' : ''}`}>
                      {post ? (isHi ? post.titleHi : post.title) : (isHi ? 'नई कहानियाँ जल्द आ रही हैं।' : 'New stories coming soon.')}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. FREE COURSES ──────────────────────────────── */}
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="section-kicker">{isHi ? 'सीखने के अवसर' : 'Learning opportunities'}</p>
                <h2 className={`mt-4 font-display text-4xl font-bold text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'सीखें, आगे बढ़ें, साझा करें।' : 'Learn, grow, share.'}
                </h2>
              </div>
              <a href={p('/courses')} className={`shrink-0 text-sm font-bold text-crimson${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'सभी पाठ्यक्रम' : 'View all courses'} →
              </a>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {(activeCourses.length ? activeCourses : [null, null, null]).map((course, i) => (
                <article
                  key={course?.id ?? i}
                  className="group rounded-2xl border border-cream-200 bg-[#FAF6F1] p-6 transition duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-card"
                >
                  <p className="font-display text-2xl font-bold text-gold-600">0{i + 1}</p>
                  <div className="mt-5 overflow-hidden rounded-xl">
                    <Placeholder
                      label={course ? (isHi ? course.titleHi : course.title) : (isHi ? 'नया पाठ्यक्रम' : 'New course')}
                      className="aspect-[4/3] transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className={`mt-5 font-display text-xl font-bold text-ink${isHi ? ' font-devanagari' : ''}`}>
                    {course ? (isHi ? course.titleHi : course.title) : (isHi ? 'जल्द उपलब्ध' : 'Coming soon')}
                  </h3>
                  <p className={`mt-2 text-sm leading-6 text-ink-500${isHi ? ' font-devanagari' : ''}`}>
                    {course ? (isHi ? course.descriptionHi : course.description) : (isHi ? 'नए सीखने के अवसरों के लिए जुड़े रहें।' : 'Stay connected for new learning opportunities.')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. GALLERY ───────────────────────────────────── */}
        <section className="bg-[#FAF6F1] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-end justify-between">
              <div>
                <p className="section-kicker">{isHi ? 'फोटो जर्नल' : 'Photo journal'}</p>
                <h2 className={`mt-4 font-display text-4xl font-bold text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'हमारे साथ बिताए पल।' : 'Moments made together.'}
                </h2>
              </div>
              <a href={p('/gallery')} className={`hidden text-sm font-bold text-crimson sm:block${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'गैलरी देखें' : 'Enter gallery'} ↗
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
              {(albums?.length ? albums : [null, null, null, null]).slice(0, 4).map((album, i) => (
                <a
                  key={album?.id ?? i}
                  href={album ? p(`/gallery/${album.id}`) : p('/gallery')}
                  className={`group ${i === 0 || i === 3 ? 'sm:mt-12' : ''}`}
                >
                  <div className="overflow-hidden rounded-2xl">
                    <Placeholder
                      label={album ? (isHi ? album.nameHi : album.name) : (isHi ? 'फोटो संग्रह' : 'Photo collection')}
                      className={`transition duration-500 group-hover:scale-105 ${i % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}
                    />
                  </div>
                  <p className={`mt-3 text-sm font-semibold text-ink-600 transition group-hover:text-crimson${isHi ? ' font-devanagari' : ''}`}>
                    {album ? (isHi ? album.nameHi : album.name) : (isHi ? 'एक साझा पल' : 'A shared moment')}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. EVENTS ────────────────────────────────────── */}
        <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="section-kicker">{isHi ? 'आने वाले अवसर' : 'Coming together'}</p>
                <h2 className={`mt-4 font-display text-4xl font-bold text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'अगला कदम, साथ में।' : 'The next step, together.'}
                </h2>
              </div>
              <a href={p('/events')} className={`shrink-0 text-sm font-bold text-crimson${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'सभी कार्यक्रम' : 'All events'} →
              </a>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {(events?.length ? events : [null, null, null]).slice(0, 3).map((event, i) => (
                <a
                  key={event?.id ?? i}
                  href={p('/events')}
                  className="group flex gap-5 rounded-2xl border border-cream-200 bg-[#FAF6F1] p-5 transition duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-card"
                >
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-crimson-50 border border-crimson-100 text-crimson">
                    <span className="font-display text-2xl font-bold leading-none">
                      {event ? new Date(event.date).getDate() : '—'}
                    </span>
                    <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-crimson-500">
                      {event
                        ? new Date(event.date).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', { month: 'short' })
                        : (isHi ? 'जल्द' : 'Soon')}
                    </span>
                  </div>
                  <div>
                    <p className={`font-display text-lg font-bold leading-tight text-ink transition group-hover:text-crimson${isHi ? ' font-devanagari' : ''}`}>
                      {event ? (isHi ? event.titleHi : event.title) : (isHi ? 'नया सामुदायिक कार्यक्रम' : 'A new community gathering')}
                    </p>
                    <p className={`mt-2 text-sm text-ink-400${isHi ? ' font-devanagari' : ''}`}>
                      {event?.location ? `📍 ${event.location}` : (isHi ? 'विवरण जल्द' : 'Details coming soon')}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── 8. TESTIMONIALS ──────────────────────────────── */}
        <section className="bg-[#FAF6F1] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div>
                <p className="section-kicker">{isHi ? 'लोगों की आवाज़' : 'Voices of impact'}</p>
                <h2 className={`mt-5 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'असली बदलाव,\nअपनों के शब्दों में।' : 'Real change,\nin people’s own words.'}
                </h2>
                <p className={`mt-6 max-w-sm leading-7 text-ink-500${isHi ? ' font-devanagari' : ''}`}>
                  {isHi
                    ? 'हर कार्यक्रम के पीछे सीखने, आत्मविश्वास और नए अवसरों की एक कहानी है।'
                    : 'Behind every programme is a story of learning, confidence and a new possibility.'}
                </p>
                <a href={p('/testimonials')} className={`mt-8 inline-flex items-center gap-2 border-b border-crimson pb-1.5 text-sm font-bold text-crimson transition-all hover:gap-4${isHi ? ' font-devanagari' : ''}`}>
                  {isHi ? 'और कहानियाँ पढ़ें' : 'Read more stories'} →
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {([
                  [isHi ? '"कंप्यूटर सीखने से मुझे काम के लिए आवेदन करने का आत्मविश्वास मिला।"' : '"Learning computers gave me the confidence to apply for work."',   isHi ? '— कोर्स प्रतिभागी'  : '— Course participant', true],
                  [isHi ? '"यहाँ हम एक-दूसरे को आगे बढ़ाते हैं।"'                                   : '"Here, we help one another move forward."',                         isHi ? '— स्वयंसेवक'       : '— Volunteer',          false],
                  [isHi ? '"बच्चों को सीखने का एक सुरक्षित और प्रेरक स्थान मिला।"'                 : '"Our children found a safe, encouraging place to learn."',         isHi ? '— अभिभावक'         : '— Parent',             false],
                  [isHi ? '"फाउंडेशन हमारे गाँव में उम्मीद और अवसर लेकर आया।"'                     : '"The foundation brought hope and opportunity to our village."',   isHi ? '— समुदाय सदस्य'    : '— Community member',   false],
                ] as const).map(([quote, attr, featured], i) => (
                  <figure
                    key={i}
                    className={`rounded-2xl p-6 ${
                      featured
                        ? 'bg-crimson-50 border border-crimson-100 sm:col-span-2'
                        : 'bg-white border border-cream-200'
                    }`}
                  >
                    <span className="font-display text-4xl leading-none text-gold-400">"</span>
                    <blockquote className={`mt-2 font-display text-lg leading-relaxed text-ink${isHi ? ' font-devanagari' : ''}`}>
                      {quote}
                    </blockquote>
                    <figcaption className={`mt-4 text-xs font-bold uppercase tracking-wider text-ink-400${isHi ? ' font-devanagari normal-case tracking-normal' : ''}`}>
                      {attr}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. CONTRIBUTE — one rich dark section ────────── */}
        <section className="bg-[#1C0E0A] px-4 py-20 text-cream sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className={`section-kicker justify-center text-gold-400${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'योगदान के तरीके' : 'Ways to contribute'}
              </p>
              <h2 className={`mt-5 font-display text-4xl font-bold sm:text-5xl${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'अपना समय, आवाज़ या सहयोग दें।' : 'Give your time, voice or support.'}
              </h2>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {([
                [isHi ? 'दान करें'        : 'Donate',         isHi ? 'आपका योगदान शिक्षा और सेवा को आगे बढ़ाता है।'                : 'Your contribution keeps learning and service moving.',                p('/donate'),    '↗'],
                [isHi ? 'स्वयंसेवक बनें' : 'Volunteer',      isHi ? 'अपना समय और कौशल समुदाय के साथ साझा करें।'                  : 'Share your time and skills with the community.',                       p('/volunteer'), '→'],
                [isHi ? 'साझेदार बनें'   : 'Partner with us', isHi ? 'मिलकर बड़ा प्रभाव बनाएँ।' : 'Build greater impact alongside communities.', p('/contact'),   '→'],
              ] as const).map(([title, body, href, icon], i) => (
                <a
                  key={i}
                  href={href}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white/10"
                >
                  <p className="font-display text-2xl font-bold text-gold-400">0{i + 1}</p>
                  <h3 className={`mt-10 font-display text-2xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>{title}</h3>
                  <p className={`mt-3 leading-7 text-cream-300${isHi ? ' font-devanagari' : ''}`}>{body}</p>
                  <span className="mt-8 block text-lg text-gold-400 transition group-hover:translate-x-2">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── 10. TRUST & TRANSPARENCY ─────────────────────── */}
        <section className="border-y border-cream-200 bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-3">
            <div>
              <p className="section-kicker">{isHi ? 'विश्वास और पारदर्शिता' : 'Trust & transparency'}</p>
              <h2 className={`mt-4 font-display text-3xl font-bold text-ink${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'हर सहयोग का सम्मान।' : 'Every contribution, honoured.'}
              </h2>
            </div>
            <a href={p('/annual-reports')} className="group border-l border-cream-300 pl-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold-600">
                01 / {isHi ? 'रिपोर्ट' : 'Reports'}
              </p>
              <p className={`mt-3 font-display text-xl font-bold text-ink transition group-hover:text-crimson${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'वार्षिक रिपोर्ट और गतिविधि विवरण' : 'Annual reports & activity updates'}
              </p>
            </a>
            <a href={p('/donate')} className="group border-l border-cream-300 pl-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold-600">
                02 / {isHi ? 'सुरक्षित दान' : 'Secure giving'}
              </p>
              <p className={`mt-3 font-display text-xl font-bold text-ink transition group-hover:text-crimson${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'सुरक्षित और सरल योगदान प्रक्रिया' : 'A simple, secure contribution process'}
              </p>
            </a>
          </div>
        </section>

        {/* ── 11. FINAL CTA — split, no gold background ────── */}
        <section className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] grid sm:grid-cols-2">
            {/* Donate side */}
            <div className="bg-crimson px-8 py-16 sm:px-12 lg:py-20">
              <p className={`text-[11px] font-bold uppercase tracking-[0.15em] text-gold-300${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'आपका समर्थन' : 'Your support'}
              </p>
              <h2 className={`mt-4 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'एक उदार कार्य,\nअनेक संभावनाएँ।' : 'One generous act.\nMany possible futures.'}
              </h2>
              <p className={`mt-4 max-w-xs leading-7 text-cream-300${isHi ? ' font-devanagari' : ''}`}>
                {isHi
                  ? 'आपका सहयोग समुदायों को सीखने, सेवा और सम्मान से जोड़ता है।'
                  : 'Your contribution connects communities to learning, service and dignity.'}
              </p>
              <a
                href={p('/donate')}
                className={`mt-8 inline-block rounded-lg bg-gold px-7 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-md${isHi ? ' font-devanagari' : ''}`}
              >
                {t('donate.cta')} ↗
              </a>
              <p className="mt-3 text-[11px] text-cream-400">
                {isHi ? '80जी कर छूट के लिए पात्र' : '80G tax exemption eligible'}
              </p>
            </div>

            {/* Volunteer side */}
            <div className="border-t border-cream-300 bg-[#FAF6F1] px-8 py-16 sm:border-t-0 sm:border-l sm:px-12 lg:py-20">
              <p className={`text-[11px] font-bold uppercase tracking-[0.15em] text-crimson${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'अपना समय दें' : 'Give your time'}
              </p>
              <h2 className={`mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'स्वयंसेवक के रूप में\nहमसे जुड़ें।' : 'Join our team\nas a volunteer.'}
              </h2>
              <p className={`mt-4 max-w-xs leading-7 text-ink-500${isHi ? ' font-devanagari' : ''}`}>
                {isHi
                  ? 'पढ़ाएं, मार्गदर्शन करें, समन्वय करें — आपका कौशल स्थायी बदलाव ला सकता है।'
                  : 'Teach, mentor, coordinate — your skills can make a lasting difference.'}
              </p>
              <a
                href={p('/volunteer')}
                className={`mt-8 inline-block rounded-lg border-2 border-crimson px-7 py-3.5 text-sm font-bold text-crimson transition hover:bg-crimson hover:text-cream${isHi ? ' font-devanagari' : ''}`}
              >
                {isHi ? 'स्वयंसेवक बनें →' : 'Volunteer with us →'}
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer
        quickLinks={navLinks}
        socialLinks={[{ label: 'Facebook', href: '#' }, { label: 'Instagram', href: '#' }, { label: 'YouTube', href: '#' }]}
      />
    </div>
  )
}
