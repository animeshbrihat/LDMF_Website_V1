import type { Metadata } from 'next'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'About Us | Lagni Devi Memorial Foundation',
  description: 'Learn about the story, mission, and vision of Lagni Devi Memorial Foundation.',
}

const BOARD_MEMBERS = [
  { name: 'Shri Ramesh Kumar Pathak', role: 'Founder & Chairperson', initials: 'RP' },
  { name: 'Smt. Sunita Devi', role: 'Secretary', initials: 'SD' },
  { name: 'Shri Anil Verma', role: 'Treasurer', initials: 'AV' },
  { name: 'Dr. Priya Sharma', role: 'Education Director', initials: 'PS' },
  { name: 'Shri Mahesh Tiwari', role: 'Community Liaison', initials: 'MT' },
  { name: 'Smt. Rekha Singh', role: 'Health Programs Head', initials: 'RS' },
]

const TIMELINE = [
  { year: '2019', event: 'Smt. Lagni Devi passes away, leaving a legacy of selfless service.' },
  { year: '2020', event: 'Foundation established in her memory by family and community members.' },
  { year: '2021', event: 'First free education camp held — 50 students coached for board exams.' },
  { year: '2022', event: 'Expanded programs to 5 districts. First health camp organized.' },
  { year: '2023', event: 'Women\'s skill development program launched. 200+ women enrolled.' },
  { year: '2024', event: '500+ students served. 15 active courses. 10 districts reached.' },
]

export default function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-crimson py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className={`font-display text-4xl sm:text-5xl font-bold text-cream mb-4${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? 'हमारे बारे में' : 'About Us'}
          </h1>
          <p className={`text-cream-300 text-lg${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? 'लग्नी देवी की स्मृति में, सेवा के संकल्प के साथ' : 'In memory of Smt. Lagni Devi — with a resolve to serve'}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-crimson-50 rounded-2xl aspect-[3/4] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-crimson mx-auto flex items-center justify-center mb-4">
                  <span className="text-4xl text-cream font-display font-bold">LD</span>
                </div>
                <p className="font-display text-crimson font-bold text-lg">Smt. Lagni Devi</p>
                <p className="text-ink-500 text-sm mt-1">1945 – 2019</p>
              </div>
            </div>
            <div>
              <h2 className={`font-display text-3xl font-bold text-crimson mb-6${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'उनकी कहानी' : 'Her Story'}
              </h2>
              <div className={`space-y-4 text-ink-600 leading-relaxed${isHi ? ' font-devanagari' : ''}`}>
                <p>
                  {isHi
                    ? 'श्रीमती लग्नी देवी एक असाधारण महिला थीं जिन्होंने अपना पूरा जीवन अपने समुदाय की सेवा में समर्पित कर दिया। उत्तर प्रदेश के एक छोटे से गाँव में जन्मी, उन्होंने कम संसाधनों में भी हमेशा दूसरों की मदद करना नहीं छोड़ा।'
                    : 'Smt. Lagni Devi was an extraordinary woman who dedicated her entire life to serving her community. Born in a small village in Uttar Pradesh, she never stopped helping others despite limited resources.'}
                </p>
                <p>
                  {isHi
                    ? 'बच्चों की शिक्षा और महिलाओं के सशक्तिकरण उनके दिल के बहुत करीब थे। वह अपने घर पर बच्चों को पढ़ाती थीं और महिलाओं को स्वरोजगार के लिए प्रेरित करती थीं।'
                    : "Children's education and women's empowerment were close to her heart. She would teach children at her home and motivate women toward self-employment."}
                </p>
                <p>
                  {isHi
                    ? '2019 में उनके निधन के बाद, उनके परिवार और समुदाय ने उनकी विरासत को जीवित रखने के लिए इस फाउंडेशन की स्थापना की।'
                    : 'After her passing in 2019, her family and community established this foundation to keep her legacy alive and continue her work of service.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-ink py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`font-display text-3xl font-bold text-gold text-center mb-12${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? 'मिशन और दृष्टि' : 'Mission & Vision'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-ink-700 rounded-2xl p-8 border border-ink-600">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className={`font-display text-xl font-bold text-gold mb-4${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'हमारा मिशन' : 'Our Mission'}
              </h3>
              <p className={`text-ink-300 leading-relaxed${isHi ? ' font-devanagari' : ''}`}>
                {isHi
                  ? 'श्रीमती लग्नी देवी की स्मृति को सम्मानित करना और उनके मूल्यों — शिक्षा, सेवा और सामुदायिक सशक्तिकरण — को आगे बढ़ाना।'
                  : 'To honour the memory of Smt. Lagni Devi and carry forward her values of education, service, and community empowerment through free programs and outreach.'}
              </p>
            </div>
            <div className="bg-ink-700 rounded-2xl p-8 border border-ink-600">
              <div className="text-3xl mb-4">🌟</div>
              <h3 className={`font-display text-xl font-bold text-gold mb-4${isHi ? ' font-devanagari' : ''}`}>
                {isHi ? 'हमारी दृष्टि' : 'Our Vision'}
              </h3>
              <p className={`text-ink-300 leading-relaxed${isHi ? ' font-devanagari' : ''}`}>
                {isHi
                  ? 'एक ऐसा समाज जहाँ हर बच्चे को शिक्षा मिले, हर महिला सशक्त हो, और हर परिवार स्वस्थ और समृद्ध हो।'
                  : 'A society where every child has access to education, every woman is empowered, and every family is healthy and prosperous — regardless of their economic background.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Timeline */}
      <section className="bg-cream-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`font-display text-3xl font-bold text-crimson text-center mb-12${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? 'हमारी यात्रा' : 'Our Journey'}
          </h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-crimson-100" />
            <div className="space-y-8">
              {TIMELINE.map((item) => (
                <div key={item.year} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-crimson flex items-center justify-center text-cream font-bold text-xs z-10 relative">
                    {item.year}
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-5 shadow-card">
                    <p className="text-ink-600 text-sm leading-relaxed">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Board Members */}
      <section className="bg-cream py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`font-display text-3xl font-bold text-crimson text-center mb-12${isHi ? ' font-devanagari' : ''}`}>
            {isHi ? 'हमारी टीम' : 'Our Team'}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {BOARD_MEMBERS.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-20 h-20 rounded-full bg-crimson-50 border-2 border-crimson-100 mx-auto flex items-center justify-center mb-3">
                  <span className="font-display font-bold text-crimson text-lg">{member.initials}</span>
                </div>
                <p className="font-semibold text-ink text-sm leading-tight">{member.name}</p>
                <p className="text-ink-400 text-xs mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
