// src/ServiceIMP/products.service.interface.ts
import { CreateProductDto } from '../Dto/create-product.dto';
import { UpdateProductDto } from '../Dto/update-product.dto';
import { Product } from '../Entity/product.schema';
import { User } from '../Entity/Auth/user.schema';

export interface IProductsService {
  create(createProductDto: CreateProductDto, user: User): Promise<Product>;
  findAll(): Promise<Product[]>;
  findOne(id: string): Promise<Product>;
  update(
    id: string,
    updateProductDto: UpdateProductDto,
    user: User,
  ): Promise<Product>;
  remove(id: string): Promise<Product>;
}
