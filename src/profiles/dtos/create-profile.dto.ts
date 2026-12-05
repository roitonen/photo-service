import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';


export class CreateProfileDto {
  @ApiProperty({ example: 'male' })
  @IsString()
  gender: string;

  @ApiProperty({ example: 'avatar.png' })
  @IsString()
  photo: string;
}