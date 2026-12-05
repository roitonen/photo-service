import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from './entities/photo.entity';
import { UpdatePhotoDto } from './dtos/update-photo.dto';
import { CreatePhotoDto } from './dtos/create-photo.dto';
import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';

@Injectable()
export class PhotosService {
  constructor(
    @InjectRepository(Photo)
    private readonly photoRepository: Repository<Photo>
  ) {}

  async createPhoto(createPhotoDto: CreatePhotoDto, userId: string): Promise<Photo> {
    return await this.photoRepository.manager.transaction(async (manager) => {
      const categories: Category[] = [];

      for (const name of new Set(createPhotoDto.categories ?? [])) {
        let category = await manager.findOneBy(Category, { name });

        if (!category) {
          category = new Category();
          category.name = name;
          category.description = '';
          category = await manager.save(category);
        }

        categories.push(category);
      }

      const newPhoto = new Photo();
      newPhoto.name = createPhotoDto.name;
      newPhoto.location = createPhotoDto.location;
      newPhoto.description = createPhotoDto.description;
      newPhoto.url = createPhotoDto.url;

      newPhoto.user = { id: userId } as User;
      newPhoto.categories = categories;

      const savedPhoto = await manager.save(newPhoto);
      savedPhoto.user = userId as unknown as User;

      return savedPhoto;
    });
  }

  async getAllPhotos(): Promise<Photo[]> {
    return await this.photoRepository.find({
      relations: { categories: true }, loadRelationIds: { relations: ['user'] },
    });
  }

  async getPhotoById(id: string): Promise<Photo> {
    const photo = await this.photoRepository.findOne({
      where: { id },
      loadRelationIds: { relations: ['user'] },
      relations: { categories: true },
    });

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    return photo;
  }

  async updatePhoto(id: string, updatedPhotoDto: UpdatePhotoDto, userId: string): Promise<Photo> {
    return await this.photoRepository.manager.transaction(async (manager) => {
      const photo = await manager.findOne(Photo, {
        where: { id },
        relations: { user: true },
      });

      if (!photo) {
        throw new NotFoundException('Photo not found');
      }

      if (photo.user.id !== userId) {
        throw new ForbiddenException('You can only update your own photos');
      }

      const { name, location, description, url, categories } = updatedPhotoDto;

      if (name !== undefined) photo.name = name;
      if (location !== undefined) photo.location = location;
      if (description !== undefined) photo.description = description;
      if (url !== undefined) photo.url = url;

      if (categories !== undefined) {
        const resolved: Category[] = [];

        for (const categoryName of new Set(categories)) {
          let category = await manager.findOneBy(Category, { name: categoryName });
          if (!category) {
            category = new Category();
            category.name = categoryName;
            category.description = '';
            category = await manager.save(category);
          }
          resolved.push(category);
        }
        photo.categories = resolved;
      }
      const savedPhoto = await manager.save(photo);
      savedPhoto.user = userId as unknown as User;

      return savedPhoto;
    });
  }

  async deletePhoto(id: string, userId: string): Promise<Photo> {
    const photo = await this.photoRepository.findOne({
      where: { id },
      relations: { user: true },
    });

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    if (photo.user.id !== userId) {
      throw new ForbiddenException('You can only delete your own photos');
    }
    return await this.photoRepository.remove(photo);
  }

}
