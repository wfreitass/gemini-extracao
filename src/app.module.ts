import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GeminiModule } from './gemini/gemini.module';
import { ConfigModule } from '@nestjs/config';
import { FilesModule } from './files/files.module';
import { ProcessingModule } from './processing/processing.module';
import { DatabaseModule } from './database/database.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [GeminiModule, ConfigModule.forRoot(
    {
      isGlobal: true,
      envFilePath: '.env',
    }
  ), FilesModule, ProcessingModule, DatabaseModule, DashboardModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
