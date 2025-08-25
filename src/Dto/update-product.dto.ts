// src/Dto/update-product.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateProductDto } from '../Dto/create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
