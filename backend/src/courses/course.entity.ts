import { Assignment } from '../assignments/assignment.entity';
import { Student } from '../students/student.entity';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ unique: true })
  code: string;

  // One course can have many assignments.
  @OneToMany(() => Assignment, (assignment) => assignment.course)
  assignments: Assignment[];

  // Reverse side of many-to-many enrollment relationship.
  @ManyToMany(() => Student, (student) => student.courses)
  students: Student[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Soft delete: course rows are marked as deleted instead of physically removed.
  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date;
}
