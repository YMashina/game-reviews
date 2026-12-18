var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, UnauthorizedException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
let AuthService = class AuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(dto) {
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
    async login(loginDto) {
        const userWithSameEmail = await this.prisma.user.findUnique({
            where: {
                email: loginDto.email,
            },
        });
        if (!userWithSameEmail) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const passwordCheck = await argon2.verify(userWithSameEmail.passwordHash, loginDto.password);
        if (passwordCheck) {
            const userData = {
                id: userWithSameEmail.id,
                email: userWithSameEmail.email,
                role: userWithSameEmail.role,
                username: userWithSameEmail.username,
            };
            const accessToken = await this.jwtService.signAsync({
                sub: userWithSameEmail.id,
            });
            return { user: userData, accessToken };
        }
        else {
            throw new UnauthorizedException('Invalid credentials');
        }
    }
    async getMe(id) {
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
    }
    ;
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map