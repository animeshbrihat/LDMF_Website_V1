import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database…')

  // Admin user
  const hash = await bcrypt.hash('admin123', 10)
  await prisma.adminUser.upsert({
    where: { email: 'admin@ldmf.org' },
    update: {},
    create: { email: 'admin@ldmf.org', passwordHash: hash },
  })

  // Home content singleton
  await prisma.homeContent.upsert({
    where: { id: 'singleton' },
    update: {},
    create: { id: 'singleton' },
  })

  // News posts
  await prisma.newsPost.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'news-1',
        title: 'Annual Education Camp 2024',
        titleHi: 'वार्षिक शिक्षा शिविर 2024',
        slug: 'annual-education-camp-2024',
        body: 'We successfully conducted our annual free education camp for 200+ students across 5 villages.',
        bodyHi: '5 गाँवों के 200+ छात्रों के लिए हमारे वार्षिक निःशुल्क शिक्षा शिविर का सफलतापूर्वक आयोजन किया।',
        isPublished: true,
        publishedAt: new Date('2024-10-01'),
      },
      {
        id: 'news-2',
        title: 'Health Camp in Rampur Village',
        titleHi: 'रामपुर गाँव में स्वास्थ्य शिविर',
        slug: 'health-camp-rampur-2024',
        body: 'A free health checkup camp was organised in Rampur village, serving over 300 residents.',
        bodyHi: 'रामपुर गाँव में एक निःशुल्क स्वास्थ्य जाँच शिविर आयोजित किया गया, जिसमें 300 से अधिक निवासियों की सेवा की गई।',
        isPublished: true,
        publishedAt: new Date('2024-09-15'),
      },
    ],
  })

  // Courses
  await prisma.course.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'course-1',
        title: 'Basic Computer Skills',
        titleHi: 'बुनियादी कंप्यूटर कौशल',
        description: 'Learn fundamental computer skills — typing, email, internet browsing, and MS Office basics.',
        descriptionHi: 'बुनियादी कंप्यूटर कौशल सीखें — टाइपिंग, ईमेल, इंटरनेट ब्राउज़िंग, और एमएस ऑफिस।',
        googleFormUrl: 'https://forms.google.com/placeholder-computer',
        isActive: true,
      },
      {
        id: 'course-2',
        title: 'Spoken English for Rural Youth',
        titleHi: 'ग्रामीण युवाओं के लिए बोलचाल की अंग्रेजी',
        description: 'A practical spoken English course designed for rural youth seeking employment.',
        descriptionHi: 'रोजगार की तलाश कर रहे ग्रामीण युवाओं के लिए एक व्यावहारिक बोलचाल की अंग्रेजी पाठ्यक्रम।',
        googleFormUrl: 'https://forms.google.com/placeholder-english',
        isActive: true,
      },
      {
        id: 'course-3',
        title: 'Women\'s Skill Development',
        titleHi: 'महिला कौशल विकास',
        description: 'Tailoring, embroidery, and entrepreneurship skills for women in rural areas.',
        descriptionHi: 'ग्रामीण क्षेत्रों की महिलाओं के लिए सिलाई, कढ़ाई और उद्यमिता कौशल।',
        googleFormUrl: 'https://forms.google.com/placeholder-women',
        isActive: true,
      },
    ],
  })

  // Activities
  await prisma.activity.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'activity-1',
        title: 'Free Coaching for Board Exams',
        titleHi: 'बोर्ड परीक्षा के लिए निःशुल्क कोचिंग',
        description: '3-month intensive coaching for Class 10 and 12 students from economically weaker sections.',
        descriptionHi: 'आर्थिक रूप से कमजोर वर्ग के कक्षा 10 और 12 के छात्रों के लिए 3 महीने की गहन कोचिंग।',
        date: new Date('2024-01-15'),
        images: [],
      },
      {
        id: 'activity-2',
        title: 'Village Cleanliness Drive',
        titleHi: 'ग्राम स्वच्छता अभियान',
        description: 'Community cleanliness drives conducted across 8 villages in partnership with local panchayats.',
        descriptionHi: 'स्थानीय पंचायतों के सहयोग से 8 गाँवों में सामुदायिक स्वच्छता अभियान चलाया गया।',
        date: new Date('2024-03-20'),
        images: [],
      },
    ],
  })

  // Gallery album
  const album = await prisma.galleryAlbum.upsert({
    where: { id: 'album-1' },
    update: {},
    create: {
      id: 'album-1',
      name: 'Education Camps 2024',
      nameHi: 'शिक्षा शिविर 2024',
    },
  })
  console.log('Gallery album:', album.name)

  // Events
  await prisma.event.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'event-1',
        title: 'Annual Foundation Day 2025',
        titleHi: 'वार्षिक स्थापना दिवस 2025',
        description: 'Join us for our annual foundation day celebration with cultural programs and award ceremonies.',
        descriptionHi: 'सांस्कृतिक कार्यक्रमों और पुरस्कार समारोहों के साथ हमारे वार्षिक स्थापना दिवस समारोह में शामिल हों।',
        date: new Date('2025-11-15'),
        location: 'Community Hall, Main Village',
        isUpcoming: true,
      },
      {
        id: 'event-2',
        title: 'Free Medical Camp',
        titleHi: 'निःशुल्क चिकित्सा शिविर',
        description: 'Free health checkup, medicines, and specialist consultations for all villagers.',
        descriptionHi: 'सभी ग्रामीणों के लिए निःशुल्क स्वास्थ्य जाँच, दवाइयाँ और विशेषज्ञ परामर्श।',
        date: new Date('2025-12-01'),
        location: 'Gram Panchayat Bhavan',
        isUpcoming: true,
      },
    ],
  })

  // Highlights
  await prisma.highlight.createMany({
    skipDuplicates: true,
    data: [
      { id: 'hl-1', year: 2020, title: 'Foundation Established', titleHi: 'फाउंडेशन की स्थापना', description: 'Lagni Devi Memorial Foundation was officially registered and began operations.', descriptionHi: 'लग्नी देवी स्मारक फाउंडेशन को आधिकारिक रूप से पंजीकृत किया गया।', sortOrder: 1 },
      { id: 'hl-2', year: 2021, title: 'First Education Camp', titleHi: 'पहला शिक्षा शिविर', description: '50 students from 3 villages received free coaching for board exams.', descriptionHi: '3 गाँवों के 50 छात्रों को बोर्ड परीक्षा के लिए निःशुल्क कोचिंग मिली।', sortOrder: 2 },
      { id: 'hl-3', year: 2022, title: 'Expanded to 5 Districts', titleHi: '5 जिलों में विस्तार', description: 'Our programs reached 5 districts across the region with 200+ beneficiaries.', descriptionHi: 'हमारे कार्यक्रम 200+ लाभार्थियों के साथ पूरे क्षेत्र के 5 जिलों तक पहुँचे।', sortOrder: 3 },
      { id: 'hl-4', year: 2023, title: 'Online Courses Launched', titleHi: 'ऑनलाइन पाठ्यक्रम शुरू', description: 'Launched free online skill development courses with 300+ enrollments.', descriptionHi: '300+ नामांकन के साथ निःशुल्क ऑनलाइन कौशल विकास पाठ्यक्रम शुरू किया।', sortOrder: 4 },
      { id: 'hl-5', year: 2024, title: '500+ Students Helped', titleHi: '500+ छात्रों की मदद', description: 'Milestone: 500+ students received education support across 10 districts.', descriptionHi: 'मील का पत्थर: 10 जिलों में 500+ छात्रों को शिक्षा सहायता मिली।', sortOrder: 5 },
    ],
  })

  console.log('✅ Seed complete')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
