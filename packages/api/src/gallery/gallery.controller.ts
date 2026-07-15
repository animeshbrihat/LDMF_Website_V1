import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { GalleryService } from './gallery.service'

@ApiTags('gallery')
@Controller('gallery')
export class GalleryController {
  constructor(private svc: GalleryService) {}

  @Get('albums') findAllAlbums() { return this.svc.findAllAlbums() }
  @Get('albums/:id') findAlbum(@Param('id') id: string) { return this.svc.findAlbum(id) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Post('albums') createAlbum(@Body() body: any) { return this.svc.createAlbum(body) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Patch('albums/:id') updateAlbum(@Param('id') id: string, @Body() body: any) { return this.svc.updateAlbum(id, body) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Delete('albums/:id') deleteAlbum(@Param('id') id: string) { return this.svc.deleteAlbum(id) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Post('photos') addPhoto(@Body() body: any) { return this.svc.addPhoto(body) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Patch('photos/reorder') reorderPhotos(@Body() body: { updates: { id: string; sortOrder: number }[] }) { return this.svc.reorderPhotos(body.updates) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Patch('albums/:albumId/cover/:photoId') setCover(@Param('albumId') albumId: string, @Param('photoId') photoId: string) { return this.svc.setCoverPhoto(albumId, photoId) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Delete('photos/:id') deletePhoto(@Param('id') id: string) { return this.svc.deletePhoto(id) }
}
