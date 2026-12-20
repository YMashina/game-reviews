import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { User } from '../generated/prisma/client.js';
import { JwtService } from '@nestjs/jwt';
type UserData = Pick<User, 'id' | 'username' | 'role' | 'email'>;
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        id: number;
        username: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: UserData;
        accessToken: string;
    }>;
    getMe(id: number): Promise<{
        id: number;
        username: string;
        email: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
}
export {};
