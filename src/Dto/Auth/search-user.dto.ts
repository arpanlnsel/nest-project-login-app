import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail } from 'class-validator';
import { PaginationDto } from '../Common/pagination.dto';

export class SearchUserDto extends PaginationDto {
  @ApiProperty({
    required: false,
    description: 'Search term for username or email',
    example: 'john',
  })
  @IsOptional()
  @IsString()
  searchTerm?: string;

  @ApiProperty({
    required: false,
    description: 'Filter by email',
    example: 'john@example.com',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    required: false,
    description: 'Filter by role ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsOptional()
  @IsString()
  roleId?: string;
}
