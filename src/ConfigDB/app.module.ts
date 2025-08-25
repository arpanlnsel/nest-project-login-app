// src/Service/app.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsModule } from '../Module/products.module';
import { RolesModule } from '../Module/Auth/role.module';
import { UserModule } from '../Module/Auth/user.module';
import { AuthModule } from '../Module/Auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { VendorModule } from '../Vender/vendor.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGO_URI ??
        (() => {
          throw new Error('MONGO_URI is not defined');
        })(),
    ),
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => {
        const expiresInMinutes = configService.get<number>(
          'JWT_EXPIRES_IN',
          120,
        ); // default to 120 minutes if not set
        return {
          secret: configService.get<string>('JWT_SECRET'),
          signOptions: {
            expiresIn: `${expiresInMinutes}m`, // use minutes
          },
        };
      },
      inject: [ConfigService],
    }),

    ProductsModule,
    RolesModule,
    UserModule,
    AuthModule,
    VendorModule,
  ],
})
export class AppModule {}
