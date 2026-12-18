import { Controller, Get, Post, Body, HttpCode, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response, Request } from 'express';
import { UseGuards } from '@nestjs/common';
import { JwtCookieGuard } from './jwt-cookie/jwt-cookie.guard.js';
import { Req } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }
  @HttpCode(200)
  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const login = await this.authService.login(body);
    res.cookie('access_token', login.accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 15 * 60 * 1000,
      path: '/',
    });
    return login.user;
  }
  @Get('me')
  @UseGuards(JwtCookieGuard)
  getMe(@Req() req: Request & { user: { id: number } }) {
    return this.authService.getMe(req.user.id);
  }
  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('access_token', { path: '/' });
  }
}

