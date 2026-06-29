<<<<<<< HEAD
import { Injectable, NotFoundException } from '@nestjs/common';
=======
import { Injectable } from '@nestjs/common';
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UniversitiesService } from '../universities/universities.service';
import { CreateProgramDto } from './dto/create-program.dto';
<<<<<<< HEAD
import { UpdateProgramDto } from './dto/update-program.dto';
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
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

<<<<<<< HEAD
  async findOne(id: string): Promise<Program> {
    return this.findByIdOrFail(id);
  }

  async update(id: string, dto: UpdateProgramDto): Promise<Program> {
    const program = await this.findByIdOrFail(id);

    // Solo se cambia la relación si el cliente envía universityId.
    if (dto.universityId !== undefined) {
      program.university = await this.universitiesService.findByIdOrFail(dto.universityId);
    }

    if (dto.name !== undefined) program.name = dto.name;
    if (dto.durationMonths !== undefined) program.durationMonths = dto.durationMonths;
    if (dto.cost !== undefined) program.cost = dto.cost;

    return this.programs.save(program);
  }

  async remove(id: string): Promise<void> {
    const result = await this.programs.delete(id);
    if (!result.affected) throw new NotFoundException('Programa no encontrado');
  }

  async findByIdOrFail(id: string): Promise<Program> {
    const program = await this.programs.findOne({ where: { id } });
    if (!program) throw new NotFoundException('Programa no encontrado');
    return program;
  }

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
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
