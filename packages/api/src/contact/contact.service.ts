import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PrismaService } from '../prisma/prisma.service'
import * as nodemailer from 'nodemailer'

@Injectable()
export class ContactService {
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

  async create(data: { name: string; email: string; phone?: string; subject: string; message: string }) {
    const submission = await this.prisma.contactSubmission.create({ data })
    this.transporter.sendMail({
      to: this.config.get('ADMIN_NOTIFICATION_EMAIL'),
      subject: `Contact: ${data.subject} — ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone ?? 'N/A'}\nSubject: ${data.subject}\n\n${data.message}`,
    }).catch(console.error)
    return submission
  }

  findAll() { return this.prisma.contactSubmission.findMany({ orderBy: { submittedAt: 'desc' } }) }

  markRead(id: string) { return this.prisma.contactSubmission.update({ where: { id }, data: { isRead: true } }) }
}
