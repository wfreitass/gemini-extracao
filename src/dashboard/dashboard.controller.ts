import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('energy')
  async getEnergyResults() {
    return this.dashboardService.getEnergyMetrics();
  }

  @Get('financial')
  async getFinancialResults() {
    return this.dashboardService.getFinancialMetrics();
  }
}
