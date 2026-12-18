import { JwtCookieGuard } from './jwt-cookie.guard.js';

describe('JwtCookieGuard', () => {
  it('should be defined', () => {
    expect(new JwtCookieGuard()).toBeDefined();
  });
});
