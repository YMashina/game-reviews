import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserType } from '../../../shared/types/users.types.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  async getUserById(userId: number) {
    const user: UserType | null = await this.prisma.user.findUnique({
      select: {
        id: true,
        username: true,
        role: true,
      },
      where: {
        id: userId,
      },
    });
    if (user === null){
      throw new NotFoundException();
    }
    return user;
  }
}
