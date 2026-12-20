import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: RegisterDto): Promise<{
        id: number;
        username: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
    login(body: LoginDto, res: Response): Promise<{
        id: number;
        username: string;
        email: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
    getMe(req: Request & {
        user: {
            id: number;
        };
    }): Promise<{
        id: number;
        username: string;
        email: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
    logout(res: Response): void;
}
