import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: RegisterDto): Promise<{
        username: string;
        role: import("../generated/prisma/enums.js").Role;
        id: number;
    }>;
    login(body: LoginDto, res: Response): Promise<{
        username: string;
        email: string;
        role: import("../generated/prisma/enums.js").Role;
        id: number;
    }>;
    getMe(req: Request & {
        user: {
            id: number;
        };
    }): Promise<{
        username: string;
        email: string;
        role: import("../generated/prisma/enums.js").Role;
        id: number;
    }>;
    logout(res: Response): void;
}
