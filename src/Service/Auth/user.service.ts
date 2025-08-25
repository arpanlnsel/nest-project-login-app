// // src/Service/Auth/user.service.ts
// import {
//   Injectable,
//   UnauthorizedException,
//   BadRequestException,
//   NotFoundException,
// } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { User, UserDocument } from '../../Entity/Auth/user.schema';
// import { Model } from 'mongoose';
// import * as bcrypt from 'bcryptjs';
// import * as nodemailer from 'nodemailer';
// import { ConfigService } from '@nestjs/config';
// import { CreateUserDto } from '../../Dto/Auth/create-user.dto';
// import { IUserService } from '../../ServiceIMP/Auth/user.service.interface';
// import { Role, RoleDocument } from '../../Entity/Auth/role.schema';
// import { UpdateUserDto } from '../../Dto/Auth/update-user.dto';
// import {
//   ForgotPasswordDto,
//   VerifyOtpDto,
// } from '../../Dto/Auth/forgot-password.dto';
// import { UpdatePasswordDto } from '../../Dto/Auth/update-password.dto';
// import { otpEmailTemplate } from '../../Templates/otp-email.template';
import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../../Entity/Auth/user.schema';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
import { CreateUserDto } from '../../Dto/Auth/create-user.dto';
import { IUserService } from '../../ServiceIMP/Auth/user.service.interface';
import { Role, RoleDocument } from '../../Entity/Auth/role.schema';
import { UpdateUserDto } from '../../Dto/Auth/update-user.dto';
import {
  ForgotPasswordDto,
  VerifyOtpDto,
} from '../../Dto/Auth/forgot-password.dto';
import { UpdatePasswordDto } from '../../Dto/Auth/update-password.dto';
import { otpEmailTemplate } from '../../Templates/otp-email.template';
import { SearchUserDto } from '../../Dto/Auth/search-user.dto';
import { PaginatedResponseDto } from '../../Dto/Common/paginated-response.dto';
import { PaginationDto } from '../../Dto/Common/pagination.dto';

@Injectable()
export class UserService implements IUserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Role.name) private roleModel: Model<RoleDocument>,
    private readonly configService: ConfigService,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<User> {
    // Check if role exists
    const role = await this.roleModel.findOne({ roleId: createUserDto.roleId });
    if (!role) {
      throw new BadRequestException('Invalid roleId');
    }
    if (!role.isValid) {
      throw new BadRequestException('Role is not valid');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const createdUser = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
    });
    return createdUser.save();
  }

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.userModel.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return user;
  }

  // src/Service/Auth/user.service.ts
  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<User>> {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.userModel.find().skip(skip).limit(limit).exec(),
      this.userModel.countDocuments().exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      total,
      page,
      limit,
      totalPages,
      data,
    };
  }

  async search(
    searchUserDto: SearchUserDto,
  ): Promise<PaginatedResponseDto<User>> {
    const page = searchUserDto.page ?? 1;
    const limit = searchUserDto.limit ?? 10;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (searchUserDto.searchTerm) {
      query.$or = [
        { userName: { $regex: searchUserDto.searchTerm, $options: 'i' } },
        { email: { $regex: searchUserDto.searchTerm, $options: 'i' } },
      ];
    }

    if (searchUserDto.email) {
      query.email = { $regex: searchUserDto.email, $options: 'i' };
    }

    if (searchUserDto.roleId) {
      query.roleId = searchUserDto.roleId;
    }

    const [data, total] = await Promise.all([
      this.userModel.find(query).skip(skip).limit(limit).exec(),
      this.userModel.countDocuments(query).exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      total,
      page,
      limit,
      totalPages,
      data,
    };
  }

  async findOne(userId: string): Promise<UserDocument> {
    const user = await this.userModel.findOne({ userId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(userId: string, updateDto: UpdateUserDto): Promise<User> {
    const user = await this.userModel.findOne({ userId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Validate role if updating
    if (updateDto.roleId) {
      const role = await this.roleModel.findOne({ roleId: updateDto.roleId });
      if (!role) throw new BadRequestException('Invalid roleId');
      if (!role.isValid) throw new BadRequestException('Role is not valid');
    }

    // Hash password if updating
    if (updateDto.password) {
      updateDto.password = await bcrypt.hash(updateDto.password, 10);
    }

    Object.assign(user, updateDto);
    return user.save();
  }

  async delete(userId: string): Promise<{ message: string }> {
    const result = await this.userModel.deleteOne({ userId }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException('User not found');
    }
    return { message: 'User deleted successfully' };
  }

  async sendForgotPasswordOtp(dto: ForgotPasswordDto) {
    const user = await this.userModel.findOne({ email: dto.email });
    if (!user) {
      throw new NotFoundException('User not found with this email');
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(otp);
    user.resetOtp = otp;

    // Read expiry minutes from env (default 10 if missing)
    const expiryMinutes = this.configService.get<number>(
      'OTP_EXPIRY_MINUTES',
      10,
    );
    user.resetOtpExpiry = new Date(Date.now() + expiryMinutes * 60 * 1000);

    await user.save();

    // Send Email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_FROM,
        pass: process.env.APP_PASS_KEY,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // await transporter.sendMail({
    //   from: process.env.SMTP_FROM,
    //   to: user.email,
    //   subject: 'Password Reset OTP',
    //   text: `Your OTP for password reset is: ${otp}. It will expire in ${expiryMinutes} minutes.`,
    // });
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: user.email,
      subject: 'Password Reset OTP',
      html: otpEmailTemplate(user.userName, otp, expiryMinutes),
    });

    return { message: 'OTP sent to your email' };
  }

  async verifyOtpAndResetPassword(dto: VerifyOtpDto) {
    if (dto.newPassword !== dto.confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const user = await this.userModel.findOne({ email: dto.email });
    if (!user || user.resetOtp !== dto.otp) {
      throw new BadRequestException('Invalid OTP');
    }

    if (!user.resetOtpExpiry || user.resetOtpExpiry < new Date()) {
      throw new BadRequestException('OTP expired');
    }

    user.password = await bcrypt.hash(dto.newPassword, 10);
    user.resetOtp = null;
    user.resetOtpExpiry = null;
    await user.save();

    return { message: 'Password updated successfully' };
  }

  async updatePassword(userId: string, dto: UpdatePasswordDto) {
    const user = await this.userModel.findOne({ userId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check old password
    const isOldPasswordValid = await bcrypt.compare(
      dto.oldPassword,
      user.password,
    );
    if (!isOldPasswordValid) {
      throw new BadRequestException('Old password is incorrect');
    }

    // Check new password match
    if (dto.newPassword !== dto.confirmPassword) {
      throw new BadRequestException(
        'New password and confirm password do not match',
      );
    }

    // Hash and save new password
    user.password = await bcrypt.hash(dto.newPassword, 10);
    await user.save();

    return { message: 'Password updated successfully' };
  }
}
