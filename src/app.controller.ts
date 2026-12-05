import { Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthService } from './auth/auth.service';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiOperation,
  ApiOkResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authService: AuthService
  ) {}

  @ApiOperation({ summary: 'Get API welcome message' })
  @ApiOkResponse({
    description: 'Returns Hello World!',
    schema: {
      type: 'string',
      example: 'Hello World!',
    },
  })
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @ApiOperation({ summary: 'Login with username and password' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['username', 'password'],
      properties: {
        username: { type: 'string', example: 'admin' },
        password: { type: 'string', example: 'your_password', format: 'password' },
      },
    },
  })
  @ApiCreatedResponse({
    description: 'Returns a JWT access token',
    schema: {
      type: 'object',
      properties: {
        access_token: { type: 'string' },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Username or password is incorrect',
    schema: {
      example: {
        message: 'Username or password is incorrect',
        error: 'Unauthorized',
        statusCode: 401,
      },
    },
  })
  @Post('login')
  @UseGuards(AuthGuard('local'))
  async login(@Request() req: any): Promise<any> {
    const token = await this.authService.login(req.user);
    return token;
  }
}
