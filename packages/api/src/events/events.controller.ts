import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { EventsService } from './events.service'

@ApiTags('events')
@Controller('events')
export class EventsController {
  constructor(private svc: EventsService) {}
  @Get() findAll(@Query('upcoming') upcoming?: string) { return this.svc.findAll(upcoming === 'true') }
  @Get(':id') findOne(@Param('id') id: string) { return this.svc.findOne(id) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Post() create(@Body() body: any) { return this.svc.create(body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.svc.update(id, body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id) }
}
