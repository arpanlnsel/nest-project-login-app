// src/Dto/create-role.dto.ts
import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({ example: 'ADMIN' })
  @IsNotEmpty()
  role: string;

  @ApiProperty({ example: 'true' })
  @IsNotEmpty()
  isValid: boolean;
}
