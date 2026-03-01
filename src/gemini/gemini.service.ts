import { Injectable, Logger, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as fs from 'fs/promises';
import { InvoiceExtractionResult } from './types/extraction-result.type';

@Injectable()
export class GeminiService {
    private readonly logger = new Logger(GeminiService.name);
    private readonly genAi: GoogleGenerativeAI;
    private readonly modelName: string;

    constructor(
        private readonly configService: ConfigService,
    ) {
        const apiKey = this.configService.get<string>('API_KEY_GEMINI') || '';
        this.genAi = new GoogleGenerativeAI(apiKey);
        this.modelName = this.configService.get<string>('GEMINI_MODEL') || 'gemini-1.5-flash';
    }

    private getExtractionPrompt(): string {
        return `
            Extraia do pdf as seguintes informações em formato JSON:
            - Nº DO CLIENTE
            - Mês de referência (ex: SET/2024)
            - Energia Elétrica: Quantidade (kWh) e Valor (R$)
            - Energia SCEEE s/ICMS: Quantidade (kWh) e Valor (R$)
            - Energia compensada GD I: Quantidade (kWh) e Valor (R$)
            - Contrib Ilum Publica Municipal: Valor (R$)
            
            Retorne apenas o JSON no seguinte formato:
            {
                "num_cliente": "string",
                "mes_referencia": "string",
                "energia_eletrica_kwh": number,
                "energia_eletrica_valor": number,
                "energia_sceee_kwh": number,
                "energia_sceee_valor": number,
                "energia_compensada_kwh": number,
                "energia_compensada_valor": number,
                "contrib_ilum_publica_valor": number
            }
        `;
    }

    async extractDataFromPdf(filePath: string): Promise<InvoiceExtractionResult> {
        this.logger.log(`Iniciando extração de dados do arquivo: ${filePath}`);
        
        try {
            const model = this.genAi.getGenerativeModel({ 
                model: this.modelName,
                generationConfig: { responseMimeType: "application/json" }
            });

            const pdfBuffer = await fs.readFile(filePath);
            const pdfPart = {
                inlineData: {
                    data: pdfBuffer.toString("base64"),
                    mimeType: "application/pdf",
                },
            };

            const result = await model.generateContent([this.getExtractionPrompt(), pdfPart]);
            const response = await result.response;
            const text = response.text();

            if (!text) {
                throw new Error('O modelo Gemini retornou uma resposta vazia.');
            }

            return JSON.parse(text) as InvoiceExtractionResult;
        } catch (error) {
            this.logger.error(`Erro ao extrair dados do PDF (${filePath}): ${error.message}`, error.stack);
            throw new InternalServerErrorException(`Falha na extração de dados da fatura: ${error.message}`);
        }
    }
}

