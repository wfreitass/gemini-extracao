import { Test, TestingModule } from '@nestjs/testing';
import { ProcessingService } from './processing.service';
import { FilesService } from '../files/files.service';
import { GeminiService } from '../gemini/gemini.service';
import { InvoiceRepository } from '../database/repositories/invoice.repository';
import { InvoiceExtractionResult } from '../gemini/types/extraction-result.type';

describe('ProcessingService', () => {
  let service: ProcessingService;
  let geminiService: GeminiService;
  let invoiceRepository: InvoiceRepository;
  let filesService: FilesService;

  const mockGeminiService = {
    extractDataFromPdf: jest.fn(),
  };

  const mockInvoiceRepository = {
    create: jest.fn(),
    findMany: jest.fn(),
  };

  const mockFilesService = {
    handleUpload: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProcessingService,
        { provide: GeminiService, useValue: mockGeminiService },
        { provide: InvoiceRepository, useValue: mockInvoiceRepository },
        { provide: FilesService, useValue: mockFilesService },
      ],
    }).compile();

    service = module.get<ProcessingService>(ProcessingService);
    geminiService = module.get<GeminiService>(GeminiService);
    invoiceRepository = module.get<InvoiceRepository>(InvoiceRepository);
    filesService = module.get<FilesService>(FilesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('processFile', () => {
    it('should extract data, calculate metrics and save to repository', async () => {
      const mockFile = { path: 'path/to/pdf', originalname: 'test.pdf' } as any;
      const mockExtraction: InvoiceExtractionResult = {
        num_cliente: '720',
        mes_referencia: 'JAN/2024',
        energia_eletrica_kwh: 100,
        energia_eletrica_valor: 90,
        energia_sceee_kwh: 200,
        energia_sceee_valor: 180,
        energia_compensada_kwh: 150,
        energia_compensada_valor: -130,
        contrib_ilum_publica_valor: 40,
      };

      mockGeminiService.extractDataFromPdf.mockResolvedValue(mockExtraction);
      mockInvoiceRepository.create.mockResolvedValue({ id: 1 });
      mockFilesService.handleUpload.mockReturnValue({ filename: 'saved.pdf' });

      const result = await service.processFile(mockFile);

      // Verify calculations in calculateMetrics
      // consumo: 100 + 200 = 300
      // valor_total_sem_gd: 90 + 180 + 40 = 310
      // economia_gd: -130
      
      expect(mockInvoiceRepository.create).toHaveBeenCalledWith(expect.objectContaining({
        consumo_energia_eletrica_kwh: 300,
        valor_total_sem_gd: 310,
        economia_gd: -130,
      }));

      expect(result).toHaveProperty('extractedData');
      expect(result.extractedData.consumo_energia_eletrica_kwh).toBe(300);
    });
  });

  describe('findAll', () => {
    it('should call repository findMany with filters', async () => {
      const filters = { num_cliente: '123' };
      await service.findAll(filters);
      expect(mockInvoiceRepository.findMany).toHaveBeenCalledWith(expect.objectContaining({
        where: { num_cliente: '123' },
      }));
    });
  });
});
