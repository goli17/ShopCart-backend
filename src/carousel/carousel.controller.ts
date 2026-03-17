import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CarouselService } from './carousel.service';
import { CreateCarouselSlideDto } from './dto/create-carousel-slide.dto';
import { UpdateCarouselSlideDto } from './dto/update-carousel-slide.dto';
import { ReorderSlidesDto } from './dto/reorder-slides.dto';

@Controller('carousel')
export class CarouselController {
  constructor(private readonly carouselService: CarouselService) {}

  @Get('slides')
  async getSlides() {
    const slides = await this.carouselService.findAll();
    return slides.map((s) => ({
      id: s.id,
      src: s.src,
      alt: s.alt,
      title: s.title ?? undefined,
      subtitle: s.subtitle ?? undefined,
      order: s.order,
    }));
  }

  @Post('slides')
  async createSlide(@Body() dto: CreateCarouselSlideDto) {
    const slide = await this.carouselService.create(dto);
    return {
      id: slide.id,
      src: slide.src,
      alt: slide.alt,
      title: slide.title ?? undefined,
      subtitle: slide.subtitle ?? undefined,
      order: slide.order,
    };
  }

  @Patch('slides/:id')
  async updateSlide(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateCarouselSlideDto,
  ) {
    const slide = await this.carouselService.update(id, dto);
    return {
      id: slide.id,
      src: slide.src,
      alt: slide.alt,
      title: slide.title ?? undefined,
      subtitle: slide.subtitle ?? undefined,
      order: slide.order,
    };
  }

  @Put('slides/:id')
  async replaceSlide(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateCarouselSlideDto,
  ) {
    const slide = await this.carouselService.replace(id, dto);
    return {
      id: slide.id,
      src: slide.src,
      alt: slide.alt,
      title: slide.title ?? undefined,
      subtitle: slide.subtitle ?? undefined,
      order: slide.order,
    };
  }

  @Delete('slides/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteSlide(@Param('id', ParseUUIDPipe) id: string) {
    await this.carouselService.remove(id);
  }

  @Put('slides/reorder')
  async reorderSlides(@Body() dto: ReorderSlidesDto) {
    const slides = await this.carouselService.reorder(dto.orderedIds);
    return slides.map((s) => ({
      id: s.id,
      src: s.src,
      alt: s.alt,
      title: s.title ?? undefined,
      subtitle: s.subtitle ?? undefined,
      order: s.order,
    }));
  }
}
