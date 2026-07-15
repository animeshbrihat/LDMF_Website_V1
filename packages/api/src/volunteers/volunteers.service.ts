import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PrismaService } from '../prisma/prisma.service'
import * as nodemailer from 'nodemailer'

@Injectable()
export class VolunteersService {
  private transporter: nodemailer.Transporter

  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: config.get('SMTP_HOST'),
      port: Number(config.get('SMTP_PORT')),
      auth: { user: config.get('SMTP_USER'), pass: config.get('SMTP_PASS') },
    })
  }

  async create(data: { name: string; email: string; phone: string; city: string; skills: string; message?: string }) {
    const submission = await this.prisma.volunteerSubmission.create({ data })
    this.transporter.sendMail({
      to: this.config.get('ADMIN_NOTIFICATION_EMAIL'),
      subject: `New Volunteer: ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCity: ${data.city}\nSkills: ${data.skills}\nMessage: ${data.message ?? 'N/A'}`,
    }).catch(console.error)
    return submission
  }

  findAll() { return this.prisma.volunteerSubmission.findMany({ orderBy: { submittedAt: 'desc' } }) }
}
