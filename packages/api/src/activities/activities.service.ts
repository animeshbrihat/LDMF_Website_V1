import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ActivitiesService {
  constructor(private prisma: PrismaService) {}
  findAll() { return this.prisma.activity.findMany({ orderBy: { date: 'desc' } }) }
  async findOne(id: string) { const r = await this.prisma.activity.findUnique({ where: { id } }); if (!r) throw new NotFoundException(); return r }
  create(data: any) { return this.prisma.activity.create({ data }) }
  async update(id: string, data: any) { await this.findOne(id); return this.prisma.activity.update({ where: { id }, data }) }
  async remove(id: string) { await this.findOne(id); return this.prisma.activity.delete({ where: { id } }) }
}
