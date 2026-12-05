import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';


export class CreateUserDto {
  @ApiProperty({ example: 'user' })
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  username: string;

  @ApiProperty({ example: 'Test User' })
  @IsString()
  @MinLength(3)
  @MaxLength(30)
  name: string;

  @ApiProperty({ example: 'your_password', format: 'password' })
  @MinLength(6)
  @MaxLength(20)
  @IsString()
  password: string;
}
