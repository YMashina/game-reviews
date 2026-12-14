import { UsersService } from './users.service.js';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getUserById(id: number): Promise<{
        id: number;
        username: string;
        role: import("../generated/prisma/enums.js").Role;
    }>;
}
