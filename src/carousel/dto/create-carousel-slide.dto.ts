import { IsString, IsOptional, IsUrl, MaxLength } from 'class-validator';

export class CreateCarouselSlideDto {
  @IsUrl()
  src: string;

  @IsString()
  @MaxLength(500)
  alt: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  subtitle?: string;
}
