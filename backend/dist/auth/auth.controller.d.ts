import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(body: RegisterDto): Promise<{
        username: string;
        role: import("../generated/prisma/enums.js").Role;
        id: number;
    }>;
    login(body: LoginDto): Promise<{
        user: {
            username: string;
            email: string;
            role: import("../generated/prisma/enums.js").Role;
            id: number;
        };
        accessToken: string;
    }>;
}
