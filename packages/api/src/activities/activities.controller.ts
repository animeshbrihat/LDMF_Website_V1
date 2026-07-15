import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { ActivitiesService } from './activities.service'

@ApiTags('activities')
@Controller('activities')
export class ActivitiesController {
  constructor(private svc: ActivitiesService) {}
  @Get() findAll() { return this.svc.findAll() }
  @Get(':id') findOne(@Param('id') id: string) { return this.svc.findOne(id) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Post() create(@Body() body: any) { return this.svc.create(body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.svc.update(id, body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id) }
}
