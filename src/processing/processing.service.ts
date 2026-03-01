import { Injectable, Logger } from '@nestjs/common';
import { FilesService } from '../files/files.service';
import { GeminiService } from '../gemini/gemini.service';
import { InvoiceExtractionResult } from '../gemini/types/extraction-result.type';
import { InvoiceRepository } from '../database/repositories/invoice.repository';
import { FindAllInvoicesDto } from './dto/find-all-invoices.dto';

@Injectable()
export class ProcessingService {
  private readonly logger = new Logger(ProcessingService.name);

  constructor(
    private readonly filesService: FilesService,
    private readonly geminiService: GeminiService,
    private readonly invoiceRepository: InvoiceRepository,
  ) {}

  async processFile(file: Express.Multer.File) {
    this.logger.log(`Iniciando processamento da fatura: ${file.originalname}`);
    
    const extractionResult = await this.geminiService.extractDataFromPdf(file.path);
    const calculatedMetrics = this.calculateMetrics(extractionResult);

    const savedInvoice = await this.invoiceRepository.create({
      ...extractionResult,
      ...calculatedMetrics,
      energia_eletrica_kwh: extractionResult.energia_eletrica_kwh || 0,
      energia_eletrica_valor: extractionResult.energia_eletrica_valor || 0,
      energia_sceee_kwh: extractionResult.energia_sceee_kwh || 0,
      energia_sceee_valor: extractionResult.energia_sceee_valor || 0,
      energia_compensada_kwh: extractionResult.energia_compensada_kwh || 0,
      energia_compensada_valor: extractionResult.energia_compensada_valor || 0,
      contrib_ilum_publica_valor: extractionResult.contrib_ilum_publica_valor || 0,
    });

    this.logger.log(`Fatura processada e salva com ID: ${savedInvoice.id}`);

    return {
      fileInfo: this.filesService.handleUpload(file),
      extractedData: {
        ...extractionResult,
        ...calculatedMetrics,
      },
      // databaseId: savedInvoice.id,
    };
  }

  private calculateMetrics(data: InvoiceExtractionResult) {
    return {
      consumo_energia_eletrica_kwh: (data.energia_eletrica_kwh || 0) + (data.energia_sceee_kwh || 0),
      energia_compensada_kwh_total: data.energia_compensada_kwh || 0,
      valor_total_sem_gd: (data.energia_eletrica_valor || 0) + 
                          (data.energia_sceee_valor || 0) + 
                          (data.contrib_ilum_publica_valor || 0),
      economia_gd: data.energia_compensada_valor || 0,
    };
  }

  async findAll(filters: FindAllInvoicesDto) {
    return this.invoiceRepository.findMany({
      where: {
        num_cliente: filters.num_cliente,
        mes_referencia: filters.mes_referencia,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
