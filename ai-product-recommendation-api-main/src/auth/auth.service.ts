import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async register(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await this.prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
    });
    return { message: 'Registration success' };
  }

  async login(data: any) {
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await bcrypt.compare(data.password, user.password);

    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    const token = jwt.sign({ userId: user.id, email: user.email }, 'secret', {
      expiresIn: '1d',
    });

    return { access_token: token };
  }

  async forgotPassword(email: string) {
    // Mock logic for simulation
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user) {
      return { message: 'Reset link sent' };
    } else {
      throw new UnauthorizedException('Email not found');
    }
  }
}
