// src/Module/Auth/user.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Role, RoleSchema } from '../../Entity/Auth/role.schema';
import { User, UserSchema } from '../../Entity/Auth/user.schema';
import { UserService } from '../../Service/Auth/user.service';
import { UserController } from '../../Controller/Auth/user.controller';
import { AuthController } from '../../Controller/Auth/auth.controller';
import { AuthModule } from './auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Role.name, schema: RoleSchema },
    ]),
    forwardRef(() => AuthModule),
  ],
  controllers: [UserController, AuthController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
