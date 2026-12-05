import { Body, Controller, Delete, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserWithProfile } from './dtos/create-user-with-profile.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateUserDto } from './dtos/update-user.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
  getSchemaPath,
} from '@nestjs/swagger';


@ApiExtraModels(UpdateUserDto)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: 'Create a user with profile' })
  @ApiBearerAuth()
  @ApiCreatedResponse({
    description: 'User and profile created successfully',
    schema: {
      example: {
        id: '857f8432-....',
        username: 'User',
        name: 'Test User',
        createdAt: '2026-12-02...',
        modifiedAt: '2026-12-02...',
        profile: {
          id: '7f4d1b1e-...',
          gender: 'male',
          photo: 'avatar.png',
          createdAt: '2026-12-02...',
          modifiedAt: '2026-12-02...',
        },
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
  @ApiConflictResponse({
    description: 'User with this username already exists',
    schema: {
      example: {
        message: 'User with this username already exists',
        error: 'Conflict',
        statusCode: 409,
      },
    },
  })
  @Post()
  @UseGuards(JwtAuthGuard)
  async createUser(
    @Body() createUserWithProfile: CreateUserWithProfile
  ): Promise<User> {
    return await this.usersService.insertUserWithProfile(createUserWithProfile);
  }

  @ApiOperation({ summary: 'Get all users with profiles' })
  @ApiOkResponse({
    description: 'Returns all users with their profiles',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        example: {
          id: '857f8432-...',
          username: 'user',
          name: 'Test User',
          createdAt: '2026-12-02...',
          modifiedAt: '2026-12-02...',
          profile: {
            id: '7f4d1b1e-...',
            gender: 'male',
            photo: 'avatar.png',
            createdAt: '2026-12-02...',
            modifiedAt: '2026-12-02...',
          },
        },
      },
    },
  })
  @Get()
  async getUsers() {
    return await this.usersService.getUsers();
  }

  @ApiOperation({ summary: 'Get user by ID with profile' })
  @ApiOkResponse({
    description: 'Returns a user with profile',
    schema: {
      example: {
        id: '857f8432-...',
        username: 'user',
        name: 'Test User',
        createdAt: '2026-12-02...',
        modifiedAt: '2026-12-02...',
        profile: {
          id: '7f4d1b1e-...',
          gender: 'male',
          photo: 'avatar.png',
          createdAt: '2026-12-02...',
          modifiedAt: '2026-12-02...',
        },
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      example: {
        message: 'User not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return await this.usersService.findUserById(id);
  }

  @ApiOperation({ summary: 'Update own user account and profile' })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'User and profile updated successfully',
    schema: {
      example: {
        id: '857f8432-...',
        username: 'user',
        name: 'user updated',
        createdAt: '2026-12-02...',
        modifiedAt: '2026-12-02...',
        profile: {
          id: '7f4d1b1e-...',
          gender: 'male',
          photo: 'user_updated.jpg',
          createdAt: '2026-12-02...',
          modifiedAt: '2026-12-02...',
        },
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
    description: 'Cannot update another user account',
    schema: {
      example: {
        message: 'You can only update your own account',
        error: 'Forbidden',
        statusCode: 403,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      example: {
        message: 'User not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @ApiConflictResponse({
    description: 'Username already exists',
    schema: {
      example: {
        message: 'User with this username already exists',
        error: 'Conflict',
        statusCode: 409,
      },
    },
  })
  @ApiBody({
    schema: {
      $ref: getSchemaPath(UpdateUserDto),
      example: {
        name: 'user updated',
        photo: 'user_updated.jpg',
      },
    },
  })
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @Request() req: any,
  ) {
    return await this.usersService.updateUser(id, updateUserDto, req.user.id);
  }

  @ApiOperation({ summary: 'Delete own user account' })
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'User deleted successfully',
    schema: {
      example: {
        message: 'User deleted successfully',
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
    description: 'Cannot delete another user account',
    schema: {
      example: {
        message: 'You can only delete your own account',
        error: 'Forbidden',
        statusCode: 403,
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found',
    schema: {
      example: {
        message: 'User not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteUser(@Param('id') id: string, @Request() req: any) {
    await this.usersService.deleteUser(id, req.user.id);
    return { message: 'User deleted successfully', statusCode: 200 };
  }
}
