import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Request,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserService } from '../../Service/Auth/user.service';
import { UpdateUserDto } from '../../Dto/Auth/update-user.dto';
import { UpdatePasswordDto } from '../../Dto/Auth/update-password.dto';
import { Role, RoleDocument } from '../../Entity/Auth/role.schema';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../Common/decorators/roles.decorator';
import { RolesGuard } from '../../Common/guards/roles.guard';
import { PaginationDto } from '../../Dto/Common/pagination.dto';
import { SearchUserDto } from '../../Dto/Auth/search-user.dto';
import { UserDocument } from '../../Entity/Auth/user.schema';

// Define interface for enhanced user response
interface EnhancedUser {
  userId: string;
  userName: string;
  email: string;
  roleId: string;
  resetOtp?: string | null;
  resetOtpExpiry?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  role: string | null;
  roleIsValid: boolean;
}

@ApiTags('users')
@ApiBearerAuth('access-token')
@Controller('users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('SUPER_ADMIN', 'ADMIN', 'USER')
export class UserController {
  constructor(
    private readonly userService: UserService,
    @InjectModel(Role.name) private roleModel: Model<RoleDocument>,
  ) {}

  @Get()
  @ApiResponse({ status: 200, description: 'List of users with pagination' })
  async findAll(@Query() paginationDto: PaginationDto) {
    const result = await this.userService.findAll(paginationDto);

    // Enhance each user with role information
    const enhancedData = await Promise.all(
      result.data.map(async (user: UserDocument): Promise<EnhancedUser> => {
        const role = await this.roleModel.findOne({ roleId: user.roleId });

        // Convert Mongoose document to plain object
        const userObject: EnhancedUser = user.toObject ? user.toObject() : user;

        return {
          ...userObject,
          role: role?.role || null,
          roleIsValid: role?.isValid || false,
        } as EnhancedUser;
      }),
    );

    return {
      ...result,
      data: enhancedData,
    };
  }

  @Get('search')
  @ApiResponse({ status: 200, description: 'Search users with filters' })
  async search(@Query() searchUserDto: SearchUserDto) {
    const result = await this.userService.search(searchUserDto);

    // Enhance each user with role information
    const enhancedData = await Promise.all(
      result.data.map(async (user: UserDocument) => {
        const role = await this.roleModel.findOne({ roleId: user.roleId });

        // Convert Mongoose document to plain object
        const userObject: Omit<UserDocument, '_id' | '__v'> = user.toObject
          ? user.toObject()
          : user;

        return {
          ...userObject,
          role: role?.role || null,
          roleIsValid: role?.isValid || false,
        };
      }),
    );

    return {
      ...result,
      data: enhancedData,
    };
  }

  @Get(':id')
  async findOne(@Param('id') userId: string) {
    const user = await this.userService.findOne(userId);
    const role = await this.roleModel.findOne({ roleId: user.roleId });

    // Convert Mongoose document to plain object if it exists
    const userObject = (user as UserDocument).toObject
      ? (user as UserDocument).toObject()
      : user;

    return {
      ...userObject,
      role: role?.role || null,
      isValid: role?.isValid || false,
    } as EnhancedUser;
  }

  @Put(':id')
  async update(@Param('id') userId: string, @Body() updateDto: UpdateUserDto) {
    return this.userService.update(userId, updateDto);
  }

  @Delete(':id')
  async delete(@Param('id') userId: string) {
    return this.userService.delete(userId);
  }

  @Put('update-password/me')
  async updatePassword(@Request() req, @Body() dto: UpdatePasswordDto) {
    return this.userService.updatePassword(req.user.userId, dto);
  }
}
