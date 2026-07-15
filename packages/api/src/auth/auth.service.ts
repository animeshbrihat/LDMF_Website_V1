import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const admin = await this.prisma.adminUser.findUnique({ where: { email } })
    if (!admin) throw new UnauthorizedException('Invalid credentials')
    const valid = await bcrypt.compare(password, admin.passwordHash)
    if (!valid) throw new UnauthorizedException('Invalid credentials')
    await this.prisma.adminUser.update({ where: { id: admin.id }, data: { lastLogin: new Date() } })
    return { access_token: this.jwt.sign({ sub: admin.id, email: admin.email }) }
  }

  async changePassword(adminId: string, newPassword: string) {
    const hash = await bcrypt.hash(newPassword, 10)
    await this.prisma.adminUser.update({ where: { id: adminId }, data: { passwordHash: hash } })
    return { message: 'Password updated' }
  }
}
