import { PartialType } from '@nestjs/swagger';
import { CreateUserWithProfile } from "./create-user-with-profile.dto";

export class UpdateUserDto extends PartialType(CreateUserWithProfile) {}