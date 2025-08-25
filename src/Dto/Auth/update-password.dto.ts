import { IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePasswordDto {
  @ApiProperty({ example: 'oldpassword123' })
  @IsNotEmpty()
  oldPassword: string;

  @ApiProperty({ example: 'newpassword123' })
  @IsNotEmpty()
  newPassword: string;

  @ApiProperty({ example: 'newpassword123' })
  @IsNotEmpty()
  confirmPassword: string;
}
