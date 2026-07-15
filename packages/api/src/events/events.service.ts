import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}
  findAll(upcomingOnly?: boolean) {
    return this.prisma.event.findMany({ where: upcomingOnly ? { isUpcoming: true } : undefined, orderBy: { date: 'asc' } })
  }
  async findOne(id: string) { const r = await this.prisma.event.findUnique({ where: { id } }); if (!r) throw new NotFoundException(); return r }
  create(data: any) { return this.prisma.event.create({ data }) }
  async update(id: string, data: any) { await this.findOne(id); return this.prisma.event.update({ where: { id }, data }) }
  async remove(id: string) { await this.findOne(id); return this.prisma.event.delete({ where: { id } }) }
}
