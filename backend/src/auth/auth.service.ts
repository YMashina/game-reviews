import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}
  async register(dto: RegisterDto) {
    const userWithSameEmail = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });
    if (userWithSameEmail) {
      throw new ConflictException('Email is already taken');
    }

    const userWithSameUsername = await this.prisma.user.findUnique({
      where: {
        username: dto.username,
      },
    });
    if (userWithSameUsername) {
      throw new ConflictException('Username is already taken');
    }

    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 1,
    });

    return this.prisma.user.create({
      data: {
        username: dto.username,
        email: dto.email,
        passwordHash,
      },
      select: {
        id: true,
        username: true,
        role: true,
      },
    });
  }
}
