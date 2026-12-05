import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Nature' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'Nature photography' })
  @IsOptional()
  @IsString()
  description?: string;
}
