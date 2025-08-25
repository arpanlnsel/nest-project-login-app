// src/Dto/Update-user.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from '../Auth/create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
