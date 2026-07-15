import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class NewsService {
  constructor(private prisma: PrismaService) {}

  findAll(publishedOnly = false) {
    return this.prisma.newsPost.findMany({
      where: publishedOnly ? { isPublished: true } : undefined,
      orderBy: { publishedAt: 'desc' },
    })
  }

  async findBySlug(slug: string) {
    const post = await this.prisma.newsPost.findUnique({ where: { slug } })
    if (!post) throw new NotFoundException('Post not found')
    return post
  }

  async findOne(id: string) {
    const post = await this.prisma.newsPost.findUnique({ where: { id } })
    if (!post) throw new NotFoundException('Post not found')
    return post
  }

  create(data: any) {
    return this.prisma.newsPost.create({ data })
  }

  async update(id: string, data: any) {
    await this.findOne(id)
    return this.prisma.newsPost.update({ where: { id }, data })
  }

  async remove(id: string) {
    await this.findOne(id)
    return this.prisma.newsPost.delete({ where: { id } })
  }
}
