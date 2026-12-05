import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dtos/create-category.dto';
import { UpdateCategoryDto } from './dtos/update-category.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
  getSchemaPath,
} from '@nestjs/swagger';

@ApiExtraModels(CreateCategoryDto, UpdateCategoryDto)
@Controller('categories')
export class CategoriesController {

  constructor(private readonly categoriesService: CategoriesService) {}

  @ApiOperation({ summary: 'Create a category' })
  @ApiBearerAuth()
  @ApiCreatedResponse({
    description: 'Category created successfully',
    schema: {
      example: {
        id: '25c213a5-...',
        name: 'Nature',
        description: 'Nature photography',
        createdAt: '2026-12-02...',
        updatedAt: '2026-12-02...',
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Missing or invalid JWT token',
    schema: {
      example: {
        message: 'Unauthorized',
        statusCode: 401,
      },
    },
  })
  @ApiBody({
    schema: {
      $ref: getSchemaPath(CreateCategoryDto),
      example: {
        name: 'Nature',
        description: 'Nature photography',
      },
    },
  })
  @Post()
  @UseGuards(JwtAuthGuard)
  async createCategory(@Body() createCategoryDto: CreateCategoryDto) {
    return await this.categoriesService.createCategory(createCategoryDto);
  }

  @ApiOperation({ summary: 'Get all categories' })
  @ApiOkResponse({
    description: 'Returns all categories',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        example: {
          id: '25c213a5-...',
          name: 'Nature',
          description: 'Nature photography',
          createdAt: '2026-12-02...',
          updatedAt: '2026-12-02...',
        },
      },
    },
  })
  @Get()
  async getAllCategories(): Promise<Category[]> {
    return await this.categoriesService.getAllCategories();
  }

  @ApiOperation({ summary: 'Get category by ID' })
  @ApiOkResponse({
    description: 'Returns a category',
    schema: {
      example: {
        id: '25c213a5-...',
        name: 'Nature',
        description: 'Nature photography',
        createdAt: '2026-12-02...',
        updatedAt: '2026-12-02...',
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Category not found',
    schema: {
      example: {
        message: 'Category not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @Get(':id')
  async getCategoryById(@Param('id') id: string) {
    return await this.categoriesService.getCategoryById(id);
  }

  @ApiOperation({ summary: 'Update category' })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'Category updated successfully',
    schema: {
      example: {
        id: '25c213a5-...',
        name: 'Nature',
        description: 'Updated nature photography',
        createdAt: '2026-12-02...',
        updatedAt: '2026-12-02...',
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Missing or invalid JWT token',
    schema: {
      example: {
        message: 'Unauthorized',
        statusCode: 401,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Category not found',
    schema: {
      example: {
        message: 'Category not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @ApiBody({
    schema: {
      $ref: getSchemaPath(UpdateCategoryDto),
      example: {
        description: 'Updated nature photography',
      },
    },
  })
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async updateCategory(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return await this.categoriesService.updateCategory(id, updateCategoryDto);
  }

  @ApiOperation({ summary: 'Delete category' })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'Category deleted successfully',
    schema: {
      example: {
        message: 'Category deleted successfully',
        statusCode: 200,
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Missing or invalid JWT token',
    schema: {
      example: {
        message: 'Unauthorized',
        statusCode: 401,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Category not found',
    schema: {
      example: {
        message: 'Category not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteCategory(@Param('id') id: string) {
    await this.categoriesService.deleteCategory(id);
    return { message: 'Category deleted successfully', statusCode: 200 };
  }

}
