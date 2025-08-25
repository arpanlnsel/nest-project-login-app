// src/Auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../../Entity/Auth/user.schema';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  generateToken(user: User): { accessToken: string } {
    const payload = {
      email: user.email,
      sub: user.userId,
      roleId: user.roleId,
    };
    return {
      accessToken: this.jwtService.sign(payload),
    };
  }
}
