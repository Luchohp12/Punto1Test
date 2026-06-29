import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { UserRole } from '../common/enums/user-role.enum';
import { UniversitiesService } from '../universities/universities.service';
import { CreateUserDto } from './dto/create-user.dto';
<<<<<<< HEAD
import { UpdateUserDto } from './dto/update-user.dto';
=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    private readonly universitiesService: UniversitiesService,
  ) {}

  async create(dto: CreateUserDto): Promise<Omit<User, 'passwordHash'>> {
<<<<<<< HEAD
    await this.ensureEmailIsAvailable(dto.email);
=======
    const exists = await this.users.exists({ where: { email: dto.email } });
    if (exists) throw new ConflictException('El correo ya está registrado');
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf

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

<<<<<<< HEAD
  async findOne(id: string): Promise<Omit<User, 'passwordHash'>> {
    const user = await this.findByIdOrFail(id);
    return this.sanitize(user);
  }

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
  findByEmail(email: string): Promise<User | null> {
    return this.users.findOne({ where: { email } });
  }

  async findByIdOrFail(id: string): Promise<User> {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

<<<<<<< HEAD
  async update(id: string, dto: UpdateUserDto): Promise<Omit<User, 'passwordHash'>> {
    const user = await this.findByIdOrFail(id);

    if (dto.email !== undefined && dto.email !== user.email) {
      await this.ensureEmailIsAvailable(dto.email, id);
      user.email = dto.email;
    }

    if (dto.fullName !== undefined) user.fullName = dto.fullName;
    if (dto.role !== undefined) user.role = dto.role;
    if (dto.active !== undefined) user.active = dto.active;

    // Si llega password, se reemplaza siempre por hash.
    if (dto.password !== undefined) {
      user.passwordHash = await bcrypt.hash(dto.password, 10);
    }

    if (dto.universityId !== undefined) {
      user.university = await this.universitiesService.findByIdOrFail(dto.universityId);
    }

    const saved = await this.users.save(user);
    return this.sanitize(saved);
  }

  async remove(id: string): Promise<void> {
    const result = await this.users.delete(id);
    if (!result.affected) throw new NotFoundException('Usuario no encontrado');
  }

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
  countActiveStudents(): Promise<number> {
    return this.users.count({
      where: { role: UserRole.ALUMNO, active: true },
    });
  }

<<<<<<< HEAD
  private async ensureEmailIsAvailable(email: string, currentUserId?: string): Promise<void> {
    const existing = await this.users.findOne({ where: { email } });
    if (existing && existing.id !== currentUserId) {
      throw new ConflictException('El correo ya está registrado');
    }
  }

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
  private sanitize(user: User): Omit<User, 'passwordHash'> {
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }
}
