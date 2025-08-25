// src/ServiceIMP/Auth/user.service.interface.ts
import { User } from '../../Entity/Auth/user.schema';
import { CreateUserDto } from '../../Dto/Auth/create-user.dto';
import { UpdateUserDto } from '../../Dto/Auth/update-user.dto';
import { SearchUserDto } from '../../Dto/Auth/search-user.dto';
import { PaginatedResponseDto } from '../../Dto/Common/paginated-response.dto';
import { PaginationDto } from '../../Dto/Common/pagination.dto';

export interface IUserService {
  // register(createUserDto: CreateUserDto): Promise<User>;
  // validateUser(email: string, password: string): Promise<User>;
  // findAll(): Promise<User[]>;
  // findOne(userId: string): Promise<User>;
  // update(userId: string, updateDto: UpdateUserDto): Promise<User>;
  // delete(userId: string): Promise<{ message: string }>;

  register(createUserDto: CreateUserDto): Promise<User>;
  validateUser(email: string, password: string): Promise<User>;
  findAll(paginationDto: PaginationDto): Promise<PaginatedResponseDto<User>>;
  search(searchUserDto: SearchUserDto): Promise<PaginatedResponseDto<User>>;
  findOne(userId: string): Promise<User>;
  update(userId: string, updateDto: UpdateUserDto): Promise<User>;
  delete(userId: string): Promise<{ message: string }>;
}
