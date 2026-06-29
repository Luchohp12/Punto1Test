import { Controller, Get, Query, Res } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { ReportsService } from './reports.service';

@ApiTags('reports')
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('summary')
  @ApiOperation({ summary: 'Generar reporte JSON o CSV' })
  @ApiQuery({ name: 'format', required: false, enum: ['json', 'csv'] })
  @ApiOkResponse({ description: 'Reporte generado' })
  async summary(
    @Query('format') format: 'json' | 'csv' = 'json',
    @Res({ passthrough: true }) response: Response,
  ) {
    const summary = await this.reportsService.getSummary();

    if (format === 'csv') {
      response.setHeader('Content-Type', 'text/csv; charset=utf-8');
      response.setHeader('Content-Disposition', 'attachment; filename="edumanager-report.csv"');
      return this.reportsService.toCsv(summary);
    }

    return summary;
  }
}
