// src/Dto/Update-role.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateRoleDto } from '../Auth/create-role.dto';

export class UpdateRoleDto extends PartialType(CreateRoleDto) {}
