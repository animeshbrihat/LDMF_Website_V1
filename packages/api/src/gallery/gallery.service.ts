import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class GalleryService {
  constructor(private prisma: PrismaService) {}

  findAllAlbums() {
    return this.prisma.galleryAlbum.findMany({ include: { photos: { orderBy: { sortOrder: 'asc' }, take: 1 } }, orderBy: { createdAt: 'desc' } })
  }

  async findAlbum(id: string) {
    const a = await this.prisma.galleryAlbum.findUnique({ where: { id }, include: { photos: { orderBy: { sortOrder: 'asc' } } } })
    if (!a) throw new NotFoundException()
    return a
  }

  createAlbum(data: any) { return this.prisma.galleryAlbum.create({ data }) }

  async updateAlbum(id: string, data: any) { await this.findAlbum(id); return this.prisma.galleryAlbum.update({ where: { id }, data }) }

  async deleteAlbum(id: string) { await this.findAlbum(id); return this.prisma.galleryAlbum.delete({ where: { id } }) }

  addPhoto(data: { albumId: string; cloudinaryUrl: string; caption?: string; captionHi?: string; sortOrder?: number }) {
    return this.prisma.galleryPhoto.create({ data })
  }

  async reorderPhotos(updates: { id: string; sortOrder: number }[]) {
    await Promise.all(updates.map(u => this.prisma.galleryPhoto.update({ where: { id: u.id }, data: { sortOrder: u.sortOrder } })))
    return { message: 'Reordered' }
  }

  async deletePhoto(id: string) { return this.prisma.galleryPhoto.delete({ where: { id } }) }

  async setCoverPhoto(albumId: string, photoId: string) {
    const photo = await this.prisma.galleryPhoto.findUnique({ where: { id: photoId } })
    if (!photo) throw new NotFoundException()
    return this.prisma.galleryAlbum.update({ where: { id: albumId }, data: { coverImage: photo.cloudinaryUrl } })
  }
}
