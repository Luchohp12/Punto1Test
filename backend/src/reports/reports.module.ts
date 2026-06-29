import { Module } from '@nestjs/common';
import { ProgramsModule } from '../programs/programs.module';
import { UsersModule } from '../users/users.module';
import { ReportsController } from './reports.controller';

@Module({
  imports: [ProgramsModule, UsersModule],
  controllers: [ReportsController],
})
export class ReportsModule {}
