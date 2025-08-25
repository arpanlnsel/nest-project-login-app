// src/Service/vendor.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vendor, VendorDocument } from './vendor.schema';
import { CreateVendorDto } from './create-vendor.dto';
import { UpdateVendorDto } from './update-vendor.dto';
import { IVendorService } from './vendor.service.interface';

@Injectable()
export class VendorService implements IVendorService {
  constructor(
    @InjectModel(Vendor.name) private vendorModel: Model<VendorDocument>,
  ) {}

  async create(dto: CreateVendorDto, userId: string) {
    const createdVendor = new this.vendorModel({
      ...dto,
      createdBy: userId,
      updatedBy: userId,
    });
    return createdVendor.save();
  }

  async findAll() {
    return this.vendorModel
      .find()
      .populate({
        path: 'createdBy',
        model: 'User',
        select: 'userName email userId',
        localField: 'createdBy',
        foreignField: 'userId',
        justOne: true,
      })
      .populate({
        path: 'updatedBy',
        model: 'User',
        select: 'userName email userId',
        localField: 'updatedBy',
        foreignField: 'userId',
        justOne: true,
      });
  }

  async findOne(id: string) {
    const vendor = await this.vendorModel
      .findOne({ vendorId: id })
      .populate({
        path: 'createdBy',
        model: 'User',
        select: 'userName email userId',
        localField: 'createdBy',
        foreignField: 'userId',
        justOne: true,
      })
      .populate({
        path: 'updatedBy',
        model: 'User',
        select: 'userName email userId',
        localField: 'updatedBy',
        foreignField: 'userId',
        justOne: true,
      });

    if (!vendor) throw new NotFoundException('Vendor not found');
    return vendor;
  }

  async update(id: string, dto: UpdateVendorDto, userId: string) {
    const updated = await this.vendorModel.findOneAndUpdate(
      { vendorId: id },
      {
        ...dto,
        updatedBy: userId,
      },
      { new: true },
    );

    if (!updated) throw new NotFoundException('Vendor not found');
    return updated;
  }

  async remove(id: string) {
    const result = await this.vendorModel.deleteOne({ vendorId: id });
    if (result.deletedCount === 0)
      throw new NotFoundException('Vendor not found');
    return { deleted: true };
  }
}
