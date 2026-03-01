import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class InvoiceRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return (this.prisma as any).invoice.create({ data });
  }

  async findMany(params: any) {
    return (this.prisma as any).invoice.findMany(params);
  }

  async findById(id: number) {
    return (this.prisma as any).invoice.findUnique({
      where: { id },
    });
  }
}
