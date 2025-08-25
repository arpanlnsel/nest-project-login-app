// src/Entity/Auth/role.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export type RoleDocument = Role & Document;

@Schema({
  timestamps: true,
  toJSON: {
    transform: function (doc, ret) {
      // Use type assertion to avoid TypeScript errors
      const retObj = ret as any;
      delete retObj._id;
      delete retObj.__v;
      return retObj;
    },
  },
  toObject: {
    transform: function (doc, ret) {
      // Use type assertion to avoid TypeScript errors
      const retObj = ret as any;
      delete retObj._id;
      delete retObj.__v;
      return retObj;
    },
  },
})
export class Role {
  @Prop({ default: (): string => uuidv4() })
  roleId: string;

  @Prop({ required: true })
  role: string;

  @Prop({ required: true })
  isValid: boolean;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const RoleSchema = SchemaFactory.createForClass(Role);
