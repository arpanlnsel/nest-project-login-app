// src/Utils/jwt.util.ts
import * as jwt from 'jsonwebtoken';
import { UnauthorizedException } from '@nestjs/common';

export function extractUserIdFromToken(authHeader: string): string {
  if (!authHeader || !authHeader.startsWith('Bearer '))
    throw new UnauthorizedException('Missing or invalid token');

  const token = authHeader.split(' ')[1];
  try {
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || '');
    return decoded.sub;
  } catch {
    throw new UnauthorizedException('Invalid or expired token');
  }
}
