// src/Controller/vendor.controller.ts
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  Req,
} from '@nestjs/common';
import { VendorService } from './vendor.service';
import { CreateVendorDto } from './create-vendor.dto';
import { UpdateVendorDto } from './update-vendor.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { extractUserIdFromToken } from '../Utils/jwt.util';
import { Request } from 'express';

@ApiBearerAuth('access-token')
@ApiTags('vendors')
@Controller('vendors')
export class VendorController {
  constructor(private readonly vendorService: VendorService) {}

  @Post()
  async create(@Body() dto: CreateVendorDto, @Req() req: Request) {
    const userId = extractUserIdFromToken(req.headers.authorization ?? '');
    return this.vendorService.create(dto, userId);
  }

  @Get()
  async findAll() {
    return this.vendorService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.vendorService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateVendorDto,
    @Req() req: Request,
  ) {
    const userId = extractUserIdFromToken(req.headers.authorization ?? '');
    return this.vendorService.update(id, dto, userId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.vendorService.remove(id);
  }
}
