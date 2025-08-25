// src/ServiceIMPL/Auth/role.service.interface.ts
import { CreateRoleDto } from '../../Dto/Auth/create-role.dto';
import { UpdateRoleDto } from '../../Dto/Auth/update-role.dto';
import { SearchRoleDto } from '../../Dto/Auth/search-role.dto';
import { PaginatedResponseDto } from '../../Dto/Common/paginated-response.dto';
import { Role } from '../../Entity/Auth/role.schema';
import { PaginationDto } from '../../Dto/Common/pagination.dto';

export interface IRoleService {
  create(createRoleDto: CreateRoleDto): Promise<Role>;
  findAll(paginationDto: PaginationDto): Promise<PaginatedResponseDto<Role>>;
  search(searchRoleDto: SearchRoleDto): Promise<PaginatedResponseDto<Role>>;
  findOne(id: string): Promise<Role>;
  update(id: string, UpdateRoleDto: UpdateRoleDto): Promise<Role>;
  remove(id: string): Promise<Role>;
}
