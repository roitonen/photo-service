import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreatePhotoDto {
  @ApiProperty({ example: 'photo_1' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Lahti' })
  @IsString()
  location: string;

  @ApiProperty({ example: 'Sunset over Vesijärvi' })
  @IsString()
  description: string;

  @ApiProperty({ example: 'https://example.com/photo_1.jpg' })
  @IsString()
  url: string;

  @ApiPropertyOptional({
    type: [String],
    example: ['Nature', 'Landscape'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  categories?: string[];
}
