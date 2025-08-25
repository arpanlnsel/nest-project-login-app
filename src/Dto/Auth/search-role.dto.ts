// src/Dto/Auth/search-role.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../Common/pagination.dto';

export class SearchRoleDto extends PaginationDto {
  @ApiProperty({
    required: false,
    description: 'Search term for role name',
    example: 'admin',
  })
  @IsOptional()
  @IsString()
  searchTerm?: string;

  @ApiProperty({
    required: false,
    description: 'Filter by validity',
    example: 'true',
  })
  @IsOptional()
  @IsString()
  isValid?: string;
}
