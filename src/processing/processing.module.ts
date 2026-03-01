import { Module } from '@nestjs/common';
import { ProcessingService } from './processing.service';
import { ProcessingController } from './processing.controller';
import { FilesModule } from '../files/files.module';
import { GeminiModule } from '../gemini/gemini.module';

@Module({
  imports: [FilesModule, GeminiModule],
  controllers: [ProcessingController],
  providers: [ProcessingService],
})
export class ProcessingModule {}
