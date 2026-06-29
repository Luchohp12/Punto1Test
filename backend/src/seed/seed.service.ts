import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { UserRole } from '../common/enums/user-role.enum';
import { Program } from '../programs/program.entity';
import { University } from '../universities/university.entity';
import { User } from '../users/user.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(University)
    private readonly universities: Repository<University>,
    @InjectRepository(Program)
    private readonly programs: Repository<Program>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    if (process.env.SEED_ENABLED === 'false') return;

    const universityCount = await this.universities.count();
    if (universityCount > 0) return;

    const u1 = await this.universities.save(
      this.universities.create({ name: 'Universidad Nacional Digital' }),
    );
    const u2 = await this.universities.save(
      this.universities.create({ name: 'Instituto Tecnológico Andino' }),
    );

    await this.programs.save([
      this.programs.create({
        name: 'Ingeniería de Software',
        university: u1,
        durationMonths: 48,
        cost: 9200000,
      }),
      this.programs.create({
        name: 'Analítica de Datos',
        university: u1,
        durationMonths: 24,
        cost: 6800000,
      }),
      this.programs.create({
        name: 'Gestión Educativa Digital',
        university: u2,
        durationMonths: 18,
        cost: 5100000,
      }),
    ]);

    const [adminHash, professorHash, studentHash] = await Promise.all([
      bcrypt.hash('Admin123!', 10),
      bcrypt.hash('Professor123!', 10),
      bcrypt.hash('Student123!', 10),
    ]);

    await this.users.save([
      this.users.create({
        fullName: 'Director Demo',
        email: 'director@edumanager.com',
        passwordHash: adminHash,
        role: UserRole.DIRECTIVO,
        active: true,
        university: u1,
      }),
      this.users.create({
        fullName: 'Profesor Demo',
        email: 'profesor@edumanager.com',
        passwordHash: professorHash,
        role: UserRole.PROFESOR,
        active: true,
        university: u1,
      }),
      this.users.create({
        fullName: 'Alumno Demo',
        email: 'alumno@edumanager.com',
        passwordHash: studentHash,
        role: UserRole.ALUMNO,
        active: true,
        university: u2,
      }),
    ]);

    this.logger.log('Seed inicial cargado');
  }
}
