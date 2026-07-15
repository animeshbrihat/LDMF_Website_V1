import { Body, Controller, Get, Post, UseGuards, Req, Headers } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { DonationsService } from './donations.service'

@ApiTags('donations')
@Controller('donations')
export class DonationsController {
  constructor(private svc: DonationsService) {}

  @Post('create-order') createOrder(@Body() body: any) { return this.svc.createOrder(body) }
  @Post('verify') verify(@Body() body: any) { return this.svc.verifyPayment(body) }
  @Get('wall') wallDonors() { return this.svc.findWallDonors() }

  @Post('webhook')
  async webhook(
    @Req() req: any,
    @Headers('x-razorpay-signature') signature: string,
  ) {
    const rawBody = req.rawBody || Buffer.from(JSON.stringify(req.body))
    return this.svc.handleWebhook(rawBody, signature)
  }

  @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  @Get() findAll() { return this.svc.findAll() }
}
