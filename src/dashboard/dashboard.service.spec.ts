import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';
import { InvoiceRepository } from '../database/repositories/invoice.repository';

describe('DashboardService', () => {
  let service: DashboardService;
  let repository: InvoiceRepository;

  const mockInvoiceRepository = {
    findMany: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: InvoiceRepository, useValue: mockInvoiceRepository },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    repository = module.get<InvoiceRepository>(InvoiceRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getEnergyMetrics', () => {
    it('should return mapped energy metrics from repository', async () => {
      const mockInvoices = [
        { mes_referencia: 'JAN/2024', consumo_energia_eletrica_kwh: 100, energia_compensada_kwh_total: 80 },
      ];
      mockInvoiceRepository.findMany.mockResolvedValue(mockInvoices);

      const result = await service.getEnergyMetrics();

      expect(mockInvoiceRepository.findMany).toHaveBeenCalledWith(expect.objectContaining({
        select: expect.objectContaining({ consumo_energia_eletrica_kwh: true }),
      }));
      expect(result).toEqual(mockInvoices);
    });
  });

  describe('getFinancialMetrics', () => {
    it('should return mapped financial metrics from repository', async () => {
      const mockInvoices = [
        { mes_referencia: 'JAN/2024', valor_total_sem_gd: 200, economia_gd: 50 },
      ];
      mockInvoiceRepository.findMany.mockResolvedValue(mockInvoices);

      const result = await service.getFinancialMetrics();

      expect(result).toEqual(mockInvoices);
    });
  });
});
