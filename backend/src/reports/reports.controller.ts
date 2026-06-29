import { Controller, Get, Headers, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiHeader, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ProgramsService } from '../programs/programs.service';
import { UsersService } from '../users/users.service';

@ApiTags('internal-reports')
@Controller('internal/reports')
export class ReportsController {
  constructor(
    private readonly programsService: ProgramsService,
    private readonly usersService: UsersService,
    private readonly config: ConfigService,
  ) {}

  @Get('summary')
  @ApiOperation({ summary: 'Agregado interno para el microservicio de reportes' })
  @ApiHeader({ name: 'x-internal-token', required: true })
  async summary(@Headers('x-internal-token') internalToken?: string) {
    const expectedToken = this.config.get<string>('INTERNAL_TOKEN');
    if (!expectedToken || internalToken !== expectedToken) {
      throw new UnauthorizedException('Token interno inválido');
    }

    const [programsByUniversity, activeStudentsTotal] = await Promise.all([
      this.programsService.countByUniversity(),
      this.usersService.countActiveStudents(),
    ]);

    return {
      generatedAt: new Date().toISOString(),
      programsByUniversity,
      activeStudentsTotal,
    };
  }
}
