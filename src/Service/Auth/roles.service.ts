// src/Service/role.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateRoleDto } from '../../Dto/Auth/create-role.dto';
import { UpdateRoleDto } from '../../Dto/Auth/update-role.dto';
import { SearchRoleDto } from '../../Dto/Auth/search-role.dto';
import { Role, RoleDocument } from '../../Entity/Auth/role.schema';
import { IRoleService } from '../../ServiceIMP/Auth/role.service.interface';
import { PaginationDto } from '../../Dto/Common/pagination.dto';
import { PaginatedResponseDto } from '../../Dto/Common/paginated-response.dto';

@Injectable()
export class RolesService implements IRoleService {
  constructor(@InjectModel(Role.name) private roleModel: Model<RoleDocument>) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    const createdRole = new this.roleModel(createRoleDto);
    return createdRole.save();
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<Role>> {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.roleModel.find().skip(skip).limit(limit).exec(),
      this.roleModel.countDocuments().exec(),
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

  // Add this method to your RolesService
  async search(
    searchRoleDto: SearchRoleDto,
  ): Promise<PaginatedResponseDto<Role>> {
    const page = searchRoleDto.page ?? 1;
    const limit = searchRoleDto.limit ?? 10;
    const skip = (page - 1) * limit;

    const query: { role?: { $regex: string; $options: string } } = {};

    if (searchRoleDto.searchTerm) {
      query.role = { $regex: searchRoleDto.searchTerm, $options: 'i' };
    }

    if (searchRoleDto.isValid !== undefined) {
      const query: {
        role?: { $regex: string; $options: string };
        isValid?: boolean;
      } = {};
    }

    const [data, total] = await Promise.all([
      this.roleModel.find(query).skip(skip).limit(limit).exec(),
      this.roleModel.countDocuments(query).exec(),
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

  async findOne(id: string): Promise<Role> {
    const role = await this.roleModel.findById(id).exec();
    if (!role) {
      throw new NotFoundException('Role not found');
    }
    return role;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<Role> {
    const updatedRole = await this.roleModel
      .findByIdAndUpdate(id, updateRoleDto, { new: true })
      .exec();
    if (!updatedRole) {
      throw new NotFoundException('Role not found');
    }
    return updatedRole;
  }

  async remove(id: string): Promise<Role> {
    const deletedRole = await this.roleModel.findByIdAndDelete(id).exec();
    if (!deletedRole) {
      throw new NotFoundException('Role not found');
    }
    return deletedRole;
  }
}
