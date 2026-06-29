import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUniversityDto } from './dto/create-university.dto';
<<<<<<< HEAD
import { UpdateUniversityDto } from './dto/update-university.dto';
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
import { University } from './university.entity';

@Injectable()
export class UniversitiesService {
  constructor(
    @InjectRepository(University)
    private readonly universities: Repository<University>,
  ) {}

  async create(dto: CreateUniversityDto): Promise<University> {
<<<<<<< HEAD
    await this.ensureNameIsAvailable(dto.name);
=======
    const exists = await this.universities.exists({ where: { name: dto.name } });
    if (exists) throw new ConflictException('La universidad ya existe');

>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
    return this.universities.save(this.universities.create(dto));
  }

  findAll(): Promise<University[]> {
    return this.universities.find({ order: { name: 'ASC' } });
  }

<<<<<<< HEAD
  async findOne(id: string): Promise<University> {
    return this.findByIdOrFail(id);
  }

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
  async findByIdOrFail(id: string): Promise<University> {
    const university = await this.universities.findOne({ where: { id } });
    if (!university) throw new NotFoundException('Universidad no encontrada');
    return university;
  }
<<<<<<< HEAD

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
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
}
