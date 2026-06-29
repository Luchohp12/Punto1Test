import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UniversitiesService } from '../universities/universities.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { Program } from './program.entity';

export interface ProgramsByUniversityRow {
  universityId: string;
  universityName: string;
  totalPrograms: number;
}

@Injectable()
export class ProgramsService {
  constructor(
    @InjectRepository(Program)
    private readonly programs: Repository<Program>,
    private readonly universitiesService: UniversitiesService,
  ) {}

  async create(dto: CreateProgramDto): Promise<Program> {
    const university = await this.universitiesService.findByIdOrFail(dto.universityId);

    const program = this.programs.create({
      name: dto.name,
      university,
      durationMonths: dto.durationMonths,
      cost: dto.cost,
    });

    return this.programs.save(program);
  }

  findAll(): Promise<Program[]> {
    return this.programs.find({ order: { createdAt: 'DESC' } });
  }

  async countByUniversity(): Promise<ProgramsByUniversityRow[]> {
    const rows = await this.programs
      .createQueryBuilder('program')
      .leftJoin('program.university', 'university')
      .select('university.id', 'universityId')
      .addSelect('university.name', 'universityName')
      .addSelect('COUNT(program.id)', 'totalPrograms')
      .groupBy('university.id')
      .addGroupBy('university.name')
      .orderBy('university.name', 'ASC')
      .getRawMany<ProgramsByUniversityRow>();

    return rows.map((row) => ({
      ...row,
      totalPrograms: Number(row.totalPrograms),
    }));
  }
}
