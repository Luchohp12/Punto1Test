import { University } from '../universities/university.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('programs')
export class Program {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @ManyToOne(() => University, (university) => university.programs, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  university: University;

  @Column({ type: 'int' })
  durationMonths: number;

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  cost: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
