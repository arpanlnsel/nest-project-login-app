// src/Dto/vendor/create-vendor.dto.ts
import { IsString, IsBoolean, IsEmail, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateVendorDto {
  @ApiProperty()
  @IsString()
  vendorName: string;

  @ApiProperty()
  @IsInt()
  vendorPhone: number;

  @ApiProperty()
  @IsEmail()
  vendorEmail: string;

  @ApiProperty()
  @IsString()
  vendorType: string;

  @ApiProperty()
  @IsBoolean()
  isValid: boolean;

  @ApiProperty()
  @IsString()
  vendorAddress: string;
}
