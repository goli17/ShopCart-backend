import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarouselSlideEntity } from './entities/carousel-slide.entity';
import { CarouselController } from './carousel.controller';
import { CarouselService } from './carousel.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([CarouselSlideEntity]),
  ],
  controllers: [CarouselController],
  providers: [CarouselService],
  exports: [CarouselService],
})
export class CarouselModule {}
