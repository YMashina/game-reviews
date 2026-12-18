import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtCookieGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.cookies?.access_token;
    if (!token || typeof token !== 'string') {
      throw new UnauthorizedException();
    } else {
      try {
        const verifyToken = await this.jwtService.verifyAsync(token, {
          algorithms: ['HS256'],
          issuer: 'game-reviews-api',
          audience: 'game-reviews-web',
        });
        if (Number.isInteger(verifyToken.sub) && verifyToken.sub > 0) {
          request.user = { id: verifyToken.sub };
          return true;
        } else {
          throw new UnauthorizedException();
        }
      }
      catch (e) {
        throw new UnauthorizedException();
      }
    }
  }
}
