import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { CarouselModule } from './carousel/carousel.module';
import { ProductModule } from './product/product.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => {
        const url = config.get<string>('DATABASE_URL');
        const synchronize = config.get('NODE_ENV') !== 'production';
        const entities = [__dirname + '/**/*.entity{.ts,.js}'];

        if (url) {
          return {
            type: 'postgres',
            url,
            entities,
            synchronize,
            ssl: url.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
          };
        }

        return {
          type: 'postgres',
          host: config.get<string>('POSTGRES_HOST') ?? 'localhost',
          port: config.get<number>('POSTGRES_PORT') ?? 5432,
          username: config.get<string>('POSTGRES_USER') ?? 'postgres',
          password: config.get<string>('POSTGRES_PASSWORD') ?? 'postgres',
          database: config.get<string>('POSTGRES_DB') ?? 'shopcart',
          entities,
          synchronize,
        };
      },
      inject: [ConfigService],
    }),
    CarouselModule,
    ProductModule,
  ],
})
export class AppModule {}
