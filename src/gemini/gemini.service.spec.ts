import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { GeminiService } from './gemini.service';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as fs from 'fs/promises';
import { InternalServerErrorException } from '@nestjs/common';

jest.mock('@google/generative-ai');
jest.mock('fs/promises');

describe('GeminiService', () => {
  let service: GeminiService;
  let configService: ConfigService;

  const mockConfigService = {
    get: jest.fn((key: string) => {
      if (key === 'API_KEY_GEMINI') return 'mock-api-key';
      if (key === 'GEMINI_MODEL') return 'gemini-1.5-flash';
      return null;
    }),
  };

  const mockResponse = {
    text: jest.fn().mockReturnValue(JSON.stringify({
      num_cliente: '12345',
      mes_referencia: 'JAN/2024',
      energia_eletrica_kwh: 100,
      energia_eletrica_valor: 50,
      energia_sceee_kwh: 50,
      energia_sceee_valor: 25,
      energia_compensada_kwh: 30,
      energia_compensada_valor: 15,
      contrib_ilum_publica_valor: 5,
    })),
  };

  const mockResult = {
    response: Promise.resolve(mockResponse),
  };

  const mockModel = {
    generateContent: jest.fn().mockResolvedValue(mockResult),
  };

  beforeEach(async () => {
    (GoogleGenerativeAI as jest.Mock).mockImplementation(() => ({
      getGenerativeModel: jest.fn().mockReturnValue(mockModel),
    }));

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GeminiService,
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<GeminiService>(GeminiService);
    configService = module.get<ConfigService>(ConfigService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('extractDataFromPdf', () => {
    it('should successfully extract data from PDF', async () => {
      const filePath = 'test.pdf';
      (fs.readFile as jest.Mock).mockResolvedValue(Buffer.from('mock-pdf-content'));

      const result = await service.extractDataFromPdf(filePath);

      expect(fs.readFile).toHaveBeenCalledWith(filePath);
      expect(mockModel.generateContent).toHaveBeenCalled();
      expect(result).toHaveProperty('num_cliente', '12345');
      expect(result.energia_eletrica_kwh).toBe(100);
    });

    it('should throw InternalServerErrorException if Gemini returns empty response', async () => {
      mockResponse.text.mockReturnValueOnce('');
      (fs.readFile as jest.Mock).mockResolvedValue(Buffer.from('content'));

      await expect(service.extractDataFromPdf('file.pdf')).rejects.toThrow(InternalServerErrorException);
    });

    it('should throw InternalServerErrorException if an error occurs', async () => {
      (fs.readFile as jest.Mock).mockRejectedValue(new Error('File not found'));

      await expect(service.extractDataFromPdf('missing.pdf')).rejects.toThrow(InternalServerErrorException);
    });
  });
});
