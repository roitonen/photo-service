import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserWithProfile } from './dtos/create-user-with-profile.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { ProfilesService } from '../profiles/profiles.service';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dtos/update-user.dto';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private readonly profilesService: ProfilesService
  ) {}

  async initializeAdmin(): Promise<void> {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
      throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be set in .env');
    }

    const exists = await this.usersRepository.existsBy({ username });

    if (exists) return;

    await this.insertUserWithProfile({
      username,
      password,
      name: username,
      gender: 'admin',
      photo: 'admin.png',
    });
  }

  async insertUserWithProfile(createUserWithProfile: CreateUserWithProfile): Promise<User> {
    const exists = await this.usersRepository.existsBy({ username: createUserWithProfile.username });
    if (exists) {
      throw new ConflictException('User with this username already exists');
    }
    const profile = this.profilesService.insertProfile(
      createUserWithProfile.gender,
      createUserWithProfile.photo,
    );

    const user = new User();
    user.username = createUserWithProfile.username;
    user.name = createUserWithProfile.name;
    user.password = await bcrypt.hash(createUserWithProfile.password, 10);
    user.profile = profile;
    return await this.usersRepository.save(user);
  }

  async getUsers(): Promise<User[]> {
    return await this.usersRepository.find({
      relations: { profile: true },
    });
  }

  async findUserByUsername(username: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { username: username },
      relations: { profile: true },
    });
  }

  async findUserById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: { profile: true },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async updateUser(id: string, updateUserDto: UpdateUserDto, userId: string): Promise<User> {
    if (userId !== id) {
      throw new ForbiddenException('You can only update your own account');
    }

    const user = await this.findUserById(id);
    const { username, name, password, gender, photo } = updateUserDto;

    if (username !== undefined && username !== user.username) {
      const exists = await this.usersRepository.existsBy({ username });

      if (exists) {
        throw new ConflictException('User with this username already exists');
      }

      user.username = username;
    }

    if (name !== undefined) user.name = name;
    if (password !== undefined) user.password = await bcrypt.hash(password, 10);
    if (gender !== undefined) user.profile.gender = gender;
    if (photo !== undefined) user.profile.photo = photo;

    return await this.usersRepository.save(user);
  }

  async deleteUser(id: string, userId: string): Promise<User> {
    if (userId !== id) {
      throw new ForbiddenException('You can only delete your own account');
    }
    const user = await this.findUserById(id);
    return await this.usersRepository.remove(user);
  }

}
