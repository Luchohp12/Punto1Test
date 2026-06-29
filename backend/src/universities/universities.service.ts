import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUniversityDto } from './dto/create-university.dto';
import { UpdateUniversityDto } from './dto/update-university.dto';
import { University } from './university.entity';

@Injectable()
export class UniversitiesService {
  constructor(
    @InjectRepository(University)
    private readonly universities: Repository<University>,
  ) {}

  async create(dto: CreateUniversityDto): Promise<University> {
    await this.ensureNameIsAvailable(dto.name);
    return this.universities.save(this.universities.create(dto));
  }

  findAll(): Promise<University[]> {
    return this.universities.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<University> {
    return this.findByIdOrFail(id);
  }

  async findByIdOrFail(id: string): Promise<University> {
    const university = await this.universities.findOne({ where: { id } });
    if (!university) throw new NotFoundException('Universidad no encontrada');
    return university;
  }

  async update(id: string, dto: UpdateUniversityDto): Promise<University> {
    const university = await this.findByIdOrFail(id);

    if (dto.name !== undefined && dto.name !== university.name) {
      await this.ensureNameIsAvailable(dto.name, id);
      university.name = dto.name;
    }

    return this.universities.save(university);
  }

  async remove(id: string): Promise<void> {
    const university = await this.findByIdOrFail(id);

    try {
      await this.universities.remove(university);
    } catch (error) {
      // PostgreSQL 23503: la universidad aún tiene programas asociados.
      if ((error as { code?: string }).code === '23503') {
        throw new ConflictException('No se puede eliminar una universidad con programas asociados');
      }
      throw error;
    }
  }

  private async ensureNameIsAvailable(name: string, currentUniversityId?: string): Promise<void> {
    const existing = await this.universities.findOne({ where: { name } });
    if (existing && existing.id !== currentUniversityId) {
      throw new ConflictException('La universidad ya existe');
    }
  }
}
