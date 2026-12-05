import { Injectable } from '@nestjs/common';
import { Profile } from './entities/profile.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProfilesService {
  constructor(@InjectRepository(Profile) private profilesRepository: Repository<Profile>) {}
   insertProfile(gender: string, photo: string): Profile {
    const profile = new Profile();
    profile.gender = gender;
    profile.photo = photo;
    return profile;
  }
}
