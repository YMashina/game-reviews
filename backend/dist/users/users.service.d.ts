import { PrismaService } from '../prisma/prisma.service.js';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getUserById(userId: number): Promise<{
        id: number;
        username: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
}
