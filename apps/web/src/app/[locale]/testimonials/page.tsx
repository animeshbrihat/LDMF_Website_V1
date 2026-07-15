import type { Metadata } from 'next'
import SiteLayout from '@/components/SiteLayout'

export const metadata: Metadata = {
  title: 'Testimonials | Lagni Devi Memorial Foundation',
}

const TESTIMONIALS = [
  { name: 'Priya Yadav', location: 'Azamgarh, UP', quote: 'The free computer course changed my life. I got a job in Lucknow and now support my family. LDMF gave me this opportunity when no one else would.', initials: 'PY', program: 'Computer Skills Course' },
  { name: 'Rahul Kumar', location: 'Mau, UP', quote: 'I was going to drop out of school. The free coaching helped me pass Class 10 with distinction. Now I am studying in college. Thank you LDMF.', initials: 'RK', program: 'Board Exam Coaching' },
  { name: 'Sunita Devi', location: 'Ballia, UP', quote: 'The tailoring course gave me independence. I run my own small shop now. My children go to school. This foundation is a blessing for families like mine.', initials: 'SD', program: "Women's Skill Development" },
  { name: 'Mohammed Arif', location: 'Azamgarh, UP', quote: 'During the health camp, doctors identified my father\'s heart condition early. He got treatment in time. We are grateful for the free medical services.', initials: 'MA', program: 'Village Health Camp' },
  { name: 'Kavita Singh', location: 'Gorakhpur, UP', quote: 'The Spoken English course helped my daughter get a call center job. She earns ₹15,000 per month now. This foundation truly transforms lives.', initials: 'KS', program: 'Spoken English Course' },
  { name: 'Dinesh Patel', location: 'Jaunpur, UP', quote: 'When drought hit our village, LDMF organized a community support camp with food and medical aid. They stood with us in our darkest hour.', initials: 'DP', program: 'Community Support Camp' },
]

export default function TestimonialsPage({ params: { locale } }: { params: { locale: string } }) {
  const isHi = locale === 'hi'
  return (
    <SiteLayout>
      <div className="bg-cream-50 min-h-screen">
        <div className="bg-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className={`font-display text-4xl font-bold text-cream${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'उनकी आवाज़ें' : 'Their Stories'}
            </h1>
            <p className={`text-cream-300 mt-4${isHi ? ' font-devanagari' : ''}`}>
              {isHi ? 'हमारे लाभार्थियों के अनुभव' : 'Experiences from our beneficiaries'}
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl shadow-card p-6 flex flex-col">
                <div className="text-3xl text-gold mb-3">"</div>
                <p className="text-ink-600 text-sm leading-relaxed flex-1 italic">{t.quote}</p>
                <div className="mt-5 pt-5 border-t border-cream-200 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-crimson-50 flex items-center justify-center flex-shrink-0">
                    <span className="text-crimson font-bold text-xs">{t.initials}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-ink text-sm">{t.name}</p>
                    <p className="text-ink-400 text-xs">{t.location}</p>
                    <p className="text-crimson text-xs mt-0.5">{t.program}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SiteLayout>
  )
}
