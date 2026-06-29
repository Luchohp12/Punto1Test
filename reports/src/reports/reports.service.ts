import { BadGatewayException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { ReportSummary } from './report-summary.interface';

@Injectable()
export class ReportsService {
  constructor(private readonly config: ConfigService) {}

  async getSummary(): Promise<ReportSummary> {
    const backendUrl = this.config.get<string>('BACKEND_URL', 'http://localhost:3000');
    const internalToken = this.config.get<string>('INTERNAL_TOKEN');

    try {
      const response = await axios.get<ReportSummary>(
        `${backendUrl}/internal/reports/summary`,
        {
          headers: { 'x-internal-token': internalToken },
          timeout: 5000,
        },
      );

      return response.data;
    } catch (error) {
      throw new BadGatewayException('No fue posible generar el reporte');
    }
  }

  toCsv(summary: ReportSummary): string {
    const rows = ['metric,university,total'];

    for (const item of summary.programsByUniversity) {
      rows.push(`programs_by_university,"${this.escape(item.universityName)}",${item.totalPrograms}`);
    }

    rows.push(`active_students,,${summary.activeStudentsTotal}`);
    return `${rows.join('\n')}\n`;
  }

  private escape(value: string): string {
    return value.replace(/"/g, '""');
  }
}
