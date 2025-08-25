// src/ServiceIMP/vendor.service.interface.ts
import { CreateVendorDto } from './create-vendor.dto';
import { UpdateVendorDto } from './update-vendor.dto';

export interface IVendorService {
  create(dto: CreateVendorDto, userId: string);
  findAll();
  findOne(id: string);
  update(id: string, dto: UpdateVendorDto, userId: string);
  remove(id: string);
}
