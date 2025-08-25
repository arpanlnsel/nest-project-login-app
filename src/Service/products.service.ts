// src/Service/products.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from '../Dto/create-product.dto';
import { UpdateProductDto } from '../Dto/update-product.dto';
import { Product, ProductDocument } from '../Entity/product.schema';
import { IProductsService } from '../ServiceIMP/products.service.interface';
import { UserDocument } from '../Entity/Auth/user.schema';
// import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProductsService implements IProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(
    createProductDto: CreateProductDto,
    user: UserDocument,
  ): Promise<Product> {
    const createdProduct = new this.productModel({
      ...createProductDto,
      createdBy: user._id,
      updatedBy: user._id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const saved = await createdProduct.save();

    const populatedProduct = await this.productModel
      .findById(saved._id)
      .populate('createdBy updatedBy', 'userName email -_id')
      .exec();

    if (!populatedProduct) {
      throw new Error('Failed to fetch newly created product');
    }

    return populatedProduct;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
    user: UserDocument,
  ): Promise<Product> {
    const updatedProduct = await this.productModel
      .findOneAndUpdate(
        { prodId: id },
        {
          ...updateProductDto,
          updatedBy: user._id,
          updatedAt: new Date(),
        },
        { new: true },
      )
      .populate('createdBy updatedBy', 'userName email -_id')
      .exec();

    if (!updatedProduct) {
      throw new Error('Product not found');
    }

    return updatedProduct;
  }

  async findAll(): Promise<Product[]> {
    return this.productModel
      .find()
      .populate('createdBy updatedBy', 'userName email -_id')
      .exec();
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel
      .findOne({ prodId: id })
      .populate('createdBy updatedBy', 'userName email -_id')
      .exec();
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async remove(id: string): Promise<Product> {
    const deletedProduct = await this.productModel
      .findOneAndDelete({ prodId: id })
      .exec();
    if (!deletedProduct) {
      throw new Error('Product not found');
    }
    return deletedProduct;
  }
}
