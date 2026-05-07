import { Student } from '../students/student.entity';
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Profile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  bio: string;

  @Column({ nullable: true })
  avatarUrl?: string;

  // Profile owns the one-to-one relationship because it stores studentId.
  @OneToOne(() => Student, (student) => student.profile, { onDelete: 'CASCADE' })
  @JoinColumn()
  student: Student;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
