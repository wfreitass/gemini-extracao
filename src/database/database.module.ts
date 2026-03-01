import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { InvoiceRepository } from './repositories/invoice.repository';

@Global()
@Module({
  providers: [PrismaService, InvoiceRepository],
  exports: [PrismaService, InvoiceRepository],
})
export class DatabaseModule {}
