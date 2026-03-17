import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarouselSlideEntity } from './entities/carousel-slide.entity';
import { CreateCarouselSlideDto } from './dto/create-carousel-slide.dto';
import { UpdateCarouselSlideDto } from './dto/update-carousel-slide.dto';

@Injectable()
export class CarouselService {
  constructor(
    @InjectRepository(CarouselSlideEntity)
    private readonly repo: Repository<CarouselSlideEntity>,
  ) {}

  async findAll(): Promise<CarouselSlideEntity[]> {
    return this.repo.find({
      order: { order: 'ASC', createdAt: 'ASC' },
    });
  }

  async findOne(id: string): Promise<CarouselSlideEntity> {
    const slide = await this.repo.findOne({ where: { id } });
    if (!slide) throw new NotFoundException(`Carousel slide ${id} not found`);
    return slide;
  }

  async create(dto: CreateCarouselSlideDto): Promise<CarouselSlideEntity> {
    const maxOrder = await this.repo
      .createQueryBuilder('s')
      .select('MAX(s.order)', 'max')
      .getRawOne<{ max: number }>();
    const order = (maxOrder?.max ?? -1) + 1;
    const entity = this.repo.create({
      ...dto,
      title: dto.title ?? null,
      subtitle: dto.subtitle ?? null,
      order,
    });
    return this.repo.save(entity);
  }

  async update(id: string, dto: UpdateCarouselSlideDto): Promise<CarouselSlideEntity> {
    const slide = await this.findOne(id);
    Object.assign(slide, dto);
    if (dto.title !== undefined) slide.title = dto.title ?? null;
    if (dto.subtitle !== undefined) slide.subtitle = dto.subtitle ?? null;
    return this.repo.save(slide);
  }

  async replace(id: string, dto: CreateCarouselSlideDto): Promise<CarouselSlideEntity> {
    const slide = await this.findOne(id);
    slide.src = dto.src;
    slide.alt = dto.alt;
    slide.title = dto.title ?? null;
    slide.subtitle = dto.subtitle ?? null;
    return this.repo.save(slide);
  }

  async remove(id: string): Promise<void> {
    const slide = await this.findOne(id);
    await this.repo.remove(slide);
  }

  async reorder(orderedIds: string[]): Promise<CarouselSlideEntity[]> {
    for (let i = 0; i < orderedIds.length; i++) {
      await this.repo.update(orderedIds[i], { order: i });
    }
    return this.findAll();
  }
}
