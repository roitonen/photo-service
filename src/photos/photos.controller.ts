import { Body, Controller, Delete, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { Photo } from './entities/photo.entity';
import { CreatePhotoDto } from './dtos/create-photo.dto';
import { UpdatePhotoDto } from './dtos/update-photo.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ApiBearerAuth, ApiBody, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { ApiExtraModels, getSchemaPath } from '@nestjs/swagger';

@ApiExtraModels(CreatePhotoDto, UpdatePhotoDto)
@Controller('photos')
export class PhotosController {
  constructor(private readonly photoService: PhotosService) {}

  @ApiOperation({ summary: 'Create a photo with categories' })
  @ApiBearerAuth()
  @ApiCreatedResponse({
    description: 'Photo created successfully',
    schema: {
      example: {
        id: 'e55ad57c-...',
        name: 'photo_1',
        location: 'Lahti',
        description: 'Sunset over Vesijärvi',
        url: 'https://example.com/photo_1.jpg',
        createdAt: '2026-12-02...',
        modifiedAt: '2026-12-02...',
        user: '3361d079-...',
        categories: [
          {
            id: '25c213a5-...',
            name: 'Nature',
            description: '',
            createdAt: '2026-12-02...',
            updatedAt: '2026-12-02...',
          },
          {
            id: 'b4e3572e-...',
            name: 'Landscape',
            description: '',
            createdAt: '2026-12-02...',
            updatedAt: '2026-12-02...',
          },
        ],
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
      $ref: getSchemaPath(CreatePhotoDto),
      example: {
        name: 'photo_1',
        location: 'Lahti',
        description: 'Sunset over Vesijärvi',
        url: 'https://example.com/photo_1.jpg',
        categories: ['Nature', 'Landscape'],
      },
    },
  })
  @Post()
  @UseGuards(JwtAuthGuard)
  async createPhoto(@Body() createPhotoDto: CreatePhotoDto, @Request() req: any) {
    return await this.photoService.createPhoto(createPhotoDto, req.user.id);
  }

  @ApiOperation({ summary: 'Get all photos with categories' })
  @ApiOkResponse({
    description: 'Returns all photos with their categories',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        example: {
          id: 'e55ad57c-...',
          name: 'photo_1',
          location: 'Lahti',
          description: 'Sunset over Vesijärvi',
          url: 'https://example.com/photo_1.jpg',
          createdAt: '2026-12-02...',
          modifiedAt: '2026-12-02...',
          user: '3361d079-...',
          categories: [
            {
              id: '25c213a5-...',
              name: 'Nature',
              description: '',
              createdAt: '2026-12-02...',
              updatedAt: '2026-12-02...',
            },
            {
              id: 'b4e3572e-...',
              name: 'Landscape',
              description: '',
              createdAt: '2026-12-02...',
              updatedAt: '2026-12-02...',
            },
          ],
        },
      },
    },
  })
  @Get()
  async getAllPhotos(): Promise<Photo[]> {
    return await this.photoService.getAllPhotos();
  }

  @ApiOperation({ summary: 'Get photo by ID with categories' })
  @ApiOkResponse({
    description: 'Returns a photo with its categories',
    schema: {
      example: {
        id: 'e55ad57c-...',
        name: 'photo_1',
        location: 'Lahti',
        description: 'Sunset over Vesijärvi',
        url: 'https://example.com/photo_1.jpg',
        createdAt: '2026-12-02...',
        modifiedAt: '2026-12-02...',
        user: '3361d079-...',
        categories: [
          {
            id: '25c213a5-...',
            name: 'Nature',
            description: '',
            createdAt: '2026-12-02...',
            updatedAt: '2026-12-02...',
          },
          {
            id: 'b4e3572e-...',
            name: 'Landscape',
            description: '',
            createdAt: '2026-12-02...',
            updatedAt: '2026-12-02...',
          },
        ],
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Photo not found',
    schema: {
      example: {
        message: 'Photo not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @Get(':id')
  async getPhotoById(@Param('id') id: string) {
    return await this.photoService.getPhotoById(id);
  }

  @ApiOperation({ summary: 'Update own photo' })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'Photo updated successfully',
    schema: {
      example: {
        id: 'e55ad57c-...',
        name: 'photo_1',
        location: 'Lahti',
        description: 'Updated photo description',
        url: 'https://example.com/photo_1.jpg',
        createdAt: '2026-12-02...',
        modifiedAt: '2026-12-02...',
        user: '3361d079-...',
        categories: [
          {
            id: '25c213a5-...',
            name: 'Nature',
            description: '',
            createdAt: '2026-12-02...',
            updatedAt: '2026-12-02...',
          },
        ],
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
  @ApiForbiddenResponse({
    description: 'Cannot update another user photo',
    schema: {
      example: {
        message: 'You can only update your own photos',
        error: 'Forbidden',
        statusCode: 403,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Photo not found',
    schema: {
      example: {
        message: 'Photo not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @ApiBody({
    schema: {
      $ref: getSchemaPath(UpdatePhotoDto), 
      example: {
        description: 'Updated photo description',
        categories: ['Nature'],
      },
    },
  })
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async updatePhoto(
    @Param('id') id: string,
    @Body() updatedPhotoDto: UpdatePhotoDto,
    @Request() req: any,
  ) {
    return await this.photoService.updatePhoto(id, updatedPhotoDto, req.user.id);
  }

  @ApiOperation({ summary: 'Delete own photo' })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'Photo deleted successfully',
    schema: {
      example: {
        message: 'Photo deleted successfully',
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
  @ApiForbiddenResponse({
    description: 'Cannot delete another user photo',
    schema: {
      example: {
        message: 'You can only delete your own photos',
        error: 'Forbidden',
        statusCode: 403,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Photo not found',
    schema: {
      example: {
        message: 'Photo not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deletePhoto(@Param('id') id: string, @Request() req: any) {
    await this.photoService.deletePhoto(id, req.user.id);
    return { message: 'Photo deleted successfully', statusCode: 200 };
  }
}