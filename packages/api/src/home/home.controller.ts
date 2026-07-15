import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { HomeService } from './home.service'

@ApiTags('home')
@Controller('home')
export class HomeController {
  constructor(private svc: HomeService) {}

  @Get() getContent() { return this.svc.getContent() }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Patch() update(@Body() body: any) { return this.svc.update(body) }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Get('dashboard') getDashboard() { return this.svc.getDashboardStats() }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Get('activity') getActivity() { return this.svc.getRecentActivity() }
}
