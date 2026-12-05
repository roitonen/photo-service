import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrmConfig } from './ormconfig';
import { UsersModule } from './users/users.module';
import { ProfilesModule } from './profiles/profiles.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { PhotosModule } from './photos/photos.module';

@Module({
  imports: [TypeOrmModule.forRoot(OrmConfig), UsersModule, ProfilesModule, AuthModule, CategoriesModule, PhotosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
