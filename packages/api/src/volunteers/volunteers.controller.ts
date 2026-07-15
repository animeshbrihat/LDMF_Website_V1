import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { VolunteersService } from './volunteers.service'

@ApiTags('volunteers')
@Controller('volunteers')
export class VolunteersController {
  constructor(private svc: VolunteersService) {}
  @Post() create(@Body() body: any) { return this.svc.create(body) }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Get() findAll() { return this.svc.findAll() }
}
