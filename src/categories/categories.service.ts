import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dtos/create-category.dto';
import { UpdateCategoryDto } from './dtos/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async createCategory(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const category = new Category();
    category.name = createCategoryDto.name;
    category.description = createCategoryDto.description ?? '';

    return await this.categoriesRepository.save(category);
  }

  async getAllCategories(): Promise<Category[]> {
    return await this.categoriesRepository.find();
  }

  async getCategoryById(id: string): Promise<Category> {
    const category = await this.categoriesRepository.findOneBy({ id });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async updateCategory(id: string, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.getCategoryById(id);
    const { name, description } = updateCategoryDto;

    if (name !== undefined) category.name = name;
    if (description !== undefined) category.description = description;

    return await this.categoriesRepository.save(category);
  }

  async deleteCategory(id: string): Promise<Category> {
    const category = await this.getCategoryById(id);
    return await this.categoriesRepository.remove(category);
  }
}