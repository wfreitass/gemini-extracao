import { Injectable } from '@nestjs/common';
import { InvoiceRepository } from '../database/repositories/invoice.repository';

@Injectable()
export class DashboardService {
  constructor(private readonly invoiceRepository: InvoiceRepository) {}

  async getEnergyMetrics() {
    const invoices = await this.invoiceRepository.findMany({
      select: {
        mes_referencia: true,
        consumo_energia_eletrica_kwh: true,
        energia_compensada_kwh_total: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    return invoices;
  }

  async getFinancialMetrics() {
    const invoices = await this.invoiceRepository.findMany({
      select: {
        mes_referencia: true,
        valor_total_sem_gd: true,
        economia_gd: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    return invoices;
  }
}
