// src/ServiceIMPL/Auth/role.service.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RolesController } from '../../Controller/Auth/role.controller';
import { RolesService } from '../../Service/Auth/roles.service';
import { Role, RoleSchema } from '../../Entity/Auth/role.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Role.name, schema: RoleSchema }]),
  ],
  controllers: [RolesController],
  providers: [RolesService],
  exports: [RolesService],
})
export class RolesModule {}
