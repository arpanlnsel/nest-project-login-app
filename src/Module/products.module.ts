// src/Module/products.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsController } from '../Controller/products.controller';
import { ProductsService } from '../Service/products.service';
import { Product, ProductSchema } from '../Entity/product.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService], // if needed outside
})
export class ProductsModule {}
