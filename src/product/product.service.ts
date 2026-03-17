import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

export interface PaginatedProducts {
  data: ProductEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly repo: Repository<ProductEntity>,
  ) {}

  async findAll(page = 1, limit = 10): Promise<PaginatedProducts> {
    const skip = (page - 1) * limit;
    const [data, total] = await this.repo.findAndCount({
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });
    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  }

  async findOne(id: string): Promise<ProductEntity> {
    const product = await this.repo.findOne({ where: { id } });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  async create(dto: CreateProductDto): Promise<ProductEntity> {
    const entity = this.repo.create({
      title: dto.title,
      description: dto.description ?? null,
      category: dto.category ?? null,
      price: dto.price != null ? String(dto.price) : '0',
      thumbnail: dto.thumbnail ?? null,
      stock: dto.stock ?? 0,
      brand: dto.brand ?? null,
    });
    return this.repo.save(entity);
  }

  async update(id: string, dto: UpdateProductDto): Promise<ProductEntity> {
    const product = await this.findOne(id);
    if (dto.title !== undefined) product.title = dto.title;
    if (dto.description !== undefined) product.description = dto.description ?? null;
    if (dto.category !== undefined) product.category = dto.category ?? null;
    if (dto.price !== undefined) product.price = String(dto.price);
    if (dto.thumbnail !== undefined) product.thumbnail = dto.thumbnail ?? null;
    if (dto.stock !== undefined) product.stock = dto.stock;
    if (dto.brand !== undefined) product.brand = dto.brand ?? null;
    return this.repo.save(product);
  }

  async replace(id: string, dto: CreateProductDto): Promise<ProductEntity> {
    const product = await this.findOne(id);
    product.title = dto.title;
    product.description = dto.description ?? null;
    product.category = dto.category ?? null;
    product.price = dto.price != null ? String(dto.price) : '0';
    product.thumbnail = dto.thumbnail ?? null;
    product.stock = dto.stock ?? 0;
    product.brand = dto.brand ?? null;
    return this.repo.save(product);
  }

  async remove(id: string): Promise<void> {
    const product = await this.findOne(id);
    await this.repo.remove(product);
  }
}
