import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { RolesService } from '../../Service/Auth/roles.service';
import { CreateRoleDto } from '../../Dto/Auth/create-role.dto';
import { UpdateRoleDto } from '../../Dto/Auth/update-role.dto';
import { SearchRoleDto } from '../../Dto/Auth/search-role.dto';
import { Role } from '../../Entity/Auth/role.schema';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../Common/decorators/roles.decorator';
import { RolesGuard } from '../../Common/guards/roles.guard';
import { PaginationDto } from '../../Dto/Common/pagination.dto';
import { PaginatedResponseDto } from '../../Dto/Common/paginated-response.dto';

@ApiTags('roles')
@ApiBearerAuth('access-token')
@Controller('roles')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('SUPER_ADMIN', 'ADMIN', 'USER')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post('/create')
  @ApiResponse({ status: 201, description: 'Role created successfully.' })
  @ApiBody({ type: CreateRoleDto })
  async create(@Body() createRoleDto: CreateRoleDto): Promise<Role> {
    return this.rolesService.create(createRoleDto);
  }

  @Get('/getAll')
  @ApiResponse({
    status: 200,
    description: 'List of all roles with pagination.',
    type: PaginatedResponseDto<Role>,
  })
  async findAll(
    @Query() paginationDto: PaginationDto,
  ): Promise<PaginatedResponseDto<Role>> {
    return this.rolesService.findAll(paginationDto);
  }

  @Get('/search')
  @ApiResponse({
    status: 200,
    description: 'Search roles with pagination.',
    type: PaginatedResponseDto<Role>,
  })
  async search(
    @Query() searchRoleDto: SearchRoleDto,
  ): Promise<PaginatedResponseDto<Role>> {
    return this.rolesService.search(searchRoleDto);
  }

  @Get('/getById/:id')
  @ApiParam({ name: 'id', description: 'Role ID' })
  @ApiResponse({ status: 200, description: 'Role found.' })
  @ApiResponse({ status: 404, description: 'Role not found.' })
  async findOne(@Param('id') id: string): Promise<Role> {
    return this.rolesService.findOne(id);
  }

  @Put('/update/:id')
  @ApiParam({ name: 'id', description: 'Role ID' })
  @ApiResponse({ status: 200, description: 'Role updated successfully.' })
  @ApiResponse({ status: 404, description: 'Role not found.' })
  @ApiBody({ type: UpdateRoleDto })
  async update(
    @Param('id') id: string,
    @Body() updateRoleDto: UpdateRoleDto,
  ): Promise<Role> {
    return this.rolesService.update(id, updateRoleDto);
  }

  @Delete('/delete/:id')
  @ApiParam({ name: 'id', description: 'Role ID' })
  @ApiResponse({ status: 200, description: 'Role deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Role not found.' })
  async remove(@Param('id') id: string): Promise<Role> {
    return this.rolesService.remove(id);
  }
}
