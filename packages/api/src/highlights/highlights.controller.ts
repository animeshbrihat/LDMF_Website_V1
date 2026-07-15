import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { HighlightsService } from './highlights.service'

@ApiTags('highlights')
@Controller('highlights')
export class HighlightsController {
  constructor(private svc: HighlightsService) {}
  @Get() findAll() { return this.svc.findAll() }
  @Get(':id') findOne(@Param('id') id: string) { return this.svc.findOne(id) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Post() create(@Body() body: any) { return this.svc.create(body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch('reorder') reorder(@Body() body: { updates: { id: string; sortOrder: number }[] }) { return this.svc.reorder(body.updates) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch(':id') update(@Param('id') id: string, @Body() body: any) { return this.svc.update(id, body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id) }
}
