// import { IntersectionType } from '@nestjs/mapped-types';
import { IntersectionType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { CreateProfileDto } from '../../profiles/dtos/create-profile.dto';

export class CreateUserWithProfile extends IntersectionType(
  CreateUserDto,
  CreateProfileDto,
) {}
