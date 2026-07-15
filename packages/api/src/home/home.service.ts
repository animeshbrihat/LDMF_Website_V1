import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

const SINGLETON_ID = 'singleton'

@Injectable()
export class HomeService {
  constructor(private prisma: PrismaService) {}

  async getContent() {
    let content = await this.prisma.homeContent.findUnique({ where: { id: SINGLETON_ID } })
    if (!content) {
      content = await this.prisma.homeContent.create({ data: { id: SINGLETON_ID } })
    }
    return content
  }

  update(data: any) {
    return this.prisma.homeContent.upsert({
      where: { id: SINGLETON_ID },
      create: { id: SINGLETON_ID, ...data },
      update: data,
    })
  }

  async getDashboardStats() {
    const [totalDonations, newVolunteers, publishedPosts, upcomingEvents, galleryPhotos, unreadContacts] = await Promise.all([
      this.prisma.donation.aggregate({ where: { status: 'success' }, _sum: { amount: true }, _count: true }),
      this.prisma.volunteerSubmission.count({ where: { submittedAt: { gte: new Date(new Date().setDate(1)) } } }),
      this.prisma.newsPost.count({ where: { isPublished: true } }),
      this.prisma.event.count({ where: { isUpcoming: true } }),
      this.prisma.galleryPhoto.count(),
      this.prisma.contactSubmission.count({ where: { isRead: false } }),
    ])
    return {
      donations: { total: totalDonations._sum.amount ?? 0, count: totalDonations._count },
      volunteersThisMonth: newVolunteers,
      publishedPosts,
      upcomingEvents,
      galleryPhotos,
      unreadContacts,
    }
  }

  async getRecentActivity() {
    const [recentDonations, recentVolunteers] = await Promise.all([
      this.prisma.donation.findMany({ where: { status: 'success' }, orderBy: { createdAt: 'desc' }, take: 5 }),
      this.prisma.volunteerSubmission.findMany({ orderBy: { submittedAt: 'desc' }, take: 5 }),
    ])
    return { recentDonations, recentVolunteers }
  }
}
