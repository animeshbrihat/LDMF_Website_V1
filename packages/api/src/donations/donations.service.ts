import { Injectable, BadRequestException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PrismaService } from '../prisma/prisma.service'
import Razorpay from 'razorpay'
import * as crypto from 'crypto'

@Injectable()
export class DonationsService {
  private razorpay: Razorpay | null = null

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {
    const keyId = config.get<string>('RAZORPAY_KEY_ID', '')
    const keySecret = config.get<string>('RAZORPAY_KEY_SECRET', '')
    if (keyId && keyId !== 'rzp_test_placeholder') {
      this.razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret })
    }
  }

  private getRazorpay(): Razorpay {
    if (!this.razorpay) throw new BadRequestException('Razorpay not configured')
    return this.razorpay
  }

  async createOrder(data: { donorName: string; email: string; phone?: string; amount: number; showOnWall?: boolean }) {
    const order = await this.getRazorpay().orders.create({
      amount: data.amount * 100,
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
    })

    const donation = await this.prisma.donation.create({
      data: {
        donorName: data.donorName,
        email: data.email,
        phone: data.phone,
        amount: data.amount,
        razorpayOrderId: order.id,
        status: 'pending',
        showOnWall: data.showOnWall ?? true,
      },
    })
    return { orderId: order.id, amount: data.amount, donationId: donation.id, key: this.config.get('RAZORPAY_KEY_ID') }
  }

  async verifyPayment(data: { razorpayOrderId: string; razorpayPaymentId: string; razorpaySignature: string }) {
    const secret = this.config.get('RAZORPAY_KEY_SECRET')!
    const body = `${data.razorpayOrderId}|${data.razorpayPaymentId}`
    const expected = crypto.createHmac('sha256', secret).update(body).digest('hex')
    if (expected !== data.razorpaySignature) throw new BadRequestException('Invalid signature')

    return this.prisma.donation.update({
      where: { razorpayOrderId: data.razorpayOrderId },
      data: { razorpayPaymentId: data.razorpayPaymentId, status: 'success' },
    })
  }

  findAll() { return this.prisma.donation.findMany({ orderBy: { createdAt: 'desc' } }) }

  findWallDonors() {
    return this.prisma.donation.findMany({ where: { status: 'success', showOnWall: true }, select: { donorName: true, amount: true, createdAt: true }, orderBy: { createdAt: 'desc' } })
  }

  async handleWebhook(rawBody: Buffer, signature: string) {
    const secret = this.config.get<string>('RAZORPAY_WEBHOOK_SECRET') || 'rzp_webhook_secret_placeholder'
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex')

    if (expectedSignature !== signature) {
      throw new BadRequestException('Invalid webhook signature')
    }

    let payload: any
    try {
      payload = JSON.parse(rawBody.toString('utf8'))
    } catch {
      throw new BadRequestException('Invalid JSON payload')
    }

    const event = payload.event
    if (event === 'payment.captured' || event === 'order.paid') {
      const payment = payload.payload?.payment?.entity
      const orderId = payment?.order_id
      const paymentId = payment?.id

      if (orderId && paymentId) {
        const donation = await this.prisma.donation.findUnique({
          where: { razorpayOrderId: orderId },
        })
        if (donation && donation.status !== 'success') {
          await this.prisma.donation.update({
            where: { razorpayOrderId: orderId },
            data: { razorpayPaymentId: paymentId, status: 'success' },
          })
        }
      }
    }
    return { status: 'ok' }
  }
}
