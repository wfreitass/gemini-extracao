import { Controller, Post, UseInterceptors, UploadedFile, BadRequestException, Get, Query, Logger } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { FilesService } from '../files/files.service';
import { ProcessingService } from './processing.service';
import { FindAllInvoicesDto } from './dto/find-all-invoices.dto';

const multerConfig = {
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, cb) => {
      const uniqueSuffix = FilesService.generateUniqueSuffix();
      cb(null, `invoice-${uniqueSuffix}${extname(file.originalname)}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== 'application/pdf') {
      return cb(new BadRequestException('Apenas arquivos PDF são permitidos'), false);
    }
    cb(null, true);
  },
};

@Controller('processing')
export class ProcessingController {
  private readonly logger = new Logger(ProcessingController.name);

  constructor(private readonly processingService: ProcessingService) {}

  @Get()
  async listInvoices(@Query() query: FindAllInvoicesDto) {
    this.logger.log(`Listando faturas com filtros: ${JSON.stringify(query)}`);
    return this.processingService.findAll(query);
  }

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', multerConfig))
  async uploadAndProcess(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      this.logger.warn('Tentativa de upload sem arquivo.');
      throw new BadRequestException('Arquivo não enviado');
    }

    this.logger.log(`Arquivo recebido: ${file.originalname}. Iniciando processamento...`);
    return this.processingService.processFile(file);
  }
}
