import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import argon2 from 'argon2';
import { LoginDto } from './dto/login.dto.js';
import { User } from '../generated/prisma/client.js';
import { JwtService } from '@nestjs/jwt';

type UserData = Pick<User, 'id' | 'username' | 'role' | 'email'>;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}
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
  async login(loginDto: LoginDto) {
    const userWithSameEmail = await this.prisma.user.findUnique({
      where: {
        email: loginDto.email,
      },
    });
    if (!userWithSameEmail) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordCheck = await argon2.verify(
      userWithSameEmail.passwordHash,
      loginDto.password,
    );

    if (passwordCheck) {
      const userData: UserData = {
        id: userWithSameEmail.id,
        email: userWithSameEmail.email,
        role: userWithSameEmail.role,
        username: userWithSameEmail.username,
      };
      const accessToken = await this.jwtService.signAsync({
        sub: userWithSameEmail.id,
      });
      return { user: userData, accessToken };
    } else {
      throw new UnauthorizedException('Invalid credentials');
    }
  }
  async getMe(id: number){
    const userWithSameId = await this.prisma.user.findUnique({
      where: {
        id,
      }, select: {
        id: true,
        username: true,
        role: true,
        email: true,
      }
    });
    if (!userWithSameId) {
      throw new UnauthorizedException();
    }
    return userWithSameId;
  };
}
