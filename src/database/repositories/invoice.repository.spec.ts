import { Test, TestingModule } from '@nestjs/testing';
import { InvoiceRepository } from './invoice.repository';
import { PrismaService } from '../prisma.service';

describe('InvoiceRepository', () => {
  let repository: InvoiceRepository;
  let prisma: PrismaService;

  const mockPrisma = {
    invoice: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvoiceRepository,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    repository = module.get<InvoiceRepository>(InvoiceRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(repository).toBeDefined();
  });

  describe('create', () => {
    it('should call prisma.invoice.create', async () => {
      const data = { num_cliente: '123' } as any;
      await repository.create(data);
      expect(mockPrisma.invoice.create).toHaveBeenCalledWith({ data });
    });
  });

  describe('findMany', () => {
    it('should call prisma.invoice.findMany', async () => {
      const params = { where: { num_cliente: '123' } };
      await repository.findMany(params);
      expect(mockPrisma.invoice.findMany).toHaveBeenCalledWith(params);
    });
  });

  describe('findById', () => {
    it('should call prisma.invoice.findUnique', async () => {
      await repository.findById(1);
      expect(mockPrisma.invoice.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
