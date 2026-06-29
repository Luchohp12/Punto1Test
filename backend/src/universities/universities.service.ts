import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUniversityDto } from './dto/create-university.dto';
import { University } from './university.entity';

@Injectable()
export class UniversitiesService {
  constructor(
    @InjectRepository(University)
    private readonly universities: Repository<University>,
  ) {}

  async create(dto: CreateUniversityDto): Promise<University> {
    const exists = await this.universities.exists({ where: { name: dto.name } });
    if (exists) throw new ConflictException('La universidad ya existe');

    return this.universities.save(this.universities.create(dto));
  }

  findAll(): Promise<University[]> {
    return this.universities.find({ order: { name: 'ASC' } });
  }

  async findByIdOrFail(id: string): Promise<University> {
    const university = await this.universities.findOne({ where: { id } });
    if (!university) throw new NotFoundException('Universidad no encontrada');
    return university;
  }
}
