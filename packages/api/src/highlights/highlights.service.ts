import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class HighlightsService {
  constructor(private prisma: PrismaService) {}
  findAll() { return this.prisma.highlight.findMany({ orderBy: { sortOrder: 'asc' } }) }
  async findOne(id: string) { const r = await this.prisma.highlight.findUnique({ where: { id } }); if (!r) throw new NotFoundException(); return r }
  create(data: any) { return this.prisma.highlight.create({ data }) }
  async update(id: string, data: any) { await this.findOne(id); return this.prisma.highlight.update({ where: { id }, data }) }
  async remove(id: string) { await this.findOne(id); return this.prisma.highlight.delete({ where: { id } }) }
  async reorder(updates: { id: string; sortOrder: number }[]) {
    await Promise.all(updates.map(u => this.prisma.highlight.update({ where: { id: u.id }, data: { sortOrder: u.sortOrder } })))
    return { message: 'Reordered' }
  }
}
