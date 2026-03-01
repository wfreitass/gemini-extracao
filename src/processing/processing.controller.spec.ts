import { Test, TestingModule } from '@nestjs/testing';
import { ProcessingController } from './processing.controller';
import { ProcessingService } from './processing.service';
import { BadRequestException } from '@nestjs/common';

describe('ProcessingController', () => {
  let controller: ProcessingController;
  let service: ProcessingService;

  const mockProcessingService = {
    findAll: jest.fn(),
    processFile: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProcessingController],
      providers: [
        { provide: ProcessingService, useValue: mockProcessingService },
      ],
    }).compile();

    controller = module.get<ProcessingController>(ProcessingController);
    service = module.get<ProcessingService>(ProcessingService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('listInvoices', () => {
    it('should call service.findAll with query', async () => {
      const query = { num_cliente: '123' } as any;
      await controller.listInvoices(query);
      expect(mockProcessingService.findAll).toHaveBeenCalledWith(query);
    });
  });

  describe('uploadAndProcess', () => {
    it('should throw BadRequestException if file is missing', async () => {
      await expect(controller.uploadAndProcess(null)).rejects.toThrow(BadRequestException);
    });

    it('should call service.processFile if file exists', async () => {
      const mockFile = { originalname: 'test.pdf' } as any;
      await controller.uploadAndProcess(mockFile);
      expect(mockProcessingService.processFile).toHaveBeenCalledWith(mockFile);
    });
  });
});
