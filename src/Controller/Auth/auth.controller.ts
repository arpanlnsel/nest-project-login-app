// src/Controller/Auth/auth.controller.ts
import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { AuthService } from '../../Service/Auth/auth.service';
import { UserService } from '../../Service/Auth/user.service';
import { CreateUserDto } from '../../Dto/Auth/create-user.dto';
import { LoginUserDto } from '../../Dto/Auth/login-user.dto';
import {
  ForgotPasswordDto,
  VerifyOtpDto,
} from '../../Dto/Auth/forgot-password.dto';
import { Role, RoleDocument } from '../../Entity/Auth/role.schema';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly userService: UserService,
    private readonly authService: AuthService,
    @InjectModel(Role.name) private roleModel: Model<RoleDocument>,
  ) {}

  @Post('register')
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  async register(@Body() dto: CreateUserDto) {
    return this.userService.register(dto);
  }

  @Post('login')
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async login(@Body() dto: LoginUserDto) {
    const user = await this.userService.validateUser(dto.email, dto.password);
    if (!user) throw new NotFoundException('User not found');

    const role = await this.roleModel.findOne({ roleId: user.roleId });
    if (!role) throw new NotFoundException('Role not found for this user');

    const token = this.authService.generateToken(user);
    return {
      message: 'Login successful',
      user: {
        userName: user.userName,
        email: user.email,
        userId: user.userId,
        roleId: user.roleId,
        role: role.role,
        isValid: role.isValid,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      ...token,
    };
  }

  @Post('forgot-password')
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.userService.sendForgotPasswordOtp(dto);
  }

  @Post('reset-password')
  resetPassword(@Body() dto: VerifyOtpDto) {
    return this.userService.verifyOtpAndResetPassword(dto);
  }
}
