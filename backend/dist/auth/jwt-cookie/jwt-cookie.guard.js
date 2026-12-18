var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
let JwtCookieGuard = class JwtCookieGuard {
    jwtService;
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = request.cookies?.access_token;
        if (!token || typeof token !== 'string') {
            throw new UnauthorizedException();
        }
        else {
            try {
                const verifyToken = await this.jwtService.verifyAsync(token, {
                    algorithms: ['HS256'],
                    issuer: 'game-reviews-api',
                    audience: 'game-reviews-web',
                });
                if (Number.isInteger(verifyToken.sub) && verifyToken.sub > 0) {
                    request.user = { id: verifyToken.sub };
                    return true;
                }
                else {
                    throw new UnauthorizedException();
                }
            }
            catch (e) {
                throw new UnauthorizedException();
            }
        }
    }
};
JwtCookieGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [JwtService])
], JwtCookieGuard);
export { JwtCookieGuard };
//# sourceMappingURL=jwt-cookie.guard.js.map