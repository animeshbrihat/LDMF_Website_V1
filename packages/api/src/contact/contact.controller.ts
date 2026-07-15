import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { ContactService } from './contact.service'

@ApiTags('contact')
@Controller('contact')
export class ContactController {
  constructor(private svc: ContactService) {}
  @Post() create(@Body() body: any) { return this.svc.create(body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Get() findAll() { return this.svc.findAll() }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch(':id/read') markRead(@Param('id') id: string) { return this.svc.markRead(id) }
}
