import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { UserRole } from '../common/enums/user-role.enum';
import { UniversitiesService } from '../universities/universities.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    private readonly universitiesService: UniversitiesService,
  ) {}

  async create(dto: CreateUserDto): Promise<Omit<User, 'passwordHash'>> {
    const exists = await this.users.exists({ where: { email: dto.email } });
    if (exists) throw new ConflictException('El correo ya está registrado');

    const university = dto.universityId
      ? await this.universitiesService.findByIdOrFail(dto.universityId)
      : null;

    const user = this.users.create({
      fullName: dto.fullName,
      email: dto.email,
      passwordHash: await bcrypt.hash(dto.password, 10),
      role: dto.role,
      active: dto.active ?? true,
      university,
    });

    const saved = await this.users.save(user);
    return this.sanitize(saved);
  }

  async findAll(): Promise<Omit<User, 'passwordHash'>[]> {
    const rows = await this.users.find({ order: { createdAt: 'DESC' } });
    return rows.map((user) => this.sanitize(user));
  }

  findByEmail(email: string): Promise<User | null> {
    return this.users.findOne({ where: { email } });
  }

  async findByIdOrFail(id: string): Promise<User> {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  countActiveStudents(): Promise<number> {
    return this.users.count({
      where: { role: UserRole.ALUMNO, active: true },
    });
  }

  private sanitize(user: User): Omit<User, 'passwordHash'> {
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }
}
