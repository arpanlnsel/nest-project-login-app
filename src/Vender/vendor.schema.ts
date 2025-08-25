// src/Entity/vendor.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export type VendorDocument = Vendor & Document;

@Schema({ timestamps: true })
export class Vendor {
  @Prop({ default: uuidv4 })
  vendorId: string;

  @Prop({ required: true })
  vendorName: string;

  @Prop({ required: true })
  vendorPhone: number;

  @Prop({ required: true })
  vendorEmail: string;

  @Prop()
  vendorType: string;

  @Prop({ default: true })
  isValid: boolean;

  @Prop()
  vendorAddress: string;

  @Prop({ type: String, ref: 'User' })
  createdBy: string;

  @Prop({ type: String, ref: 'User' })
  updatedBy: string;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
