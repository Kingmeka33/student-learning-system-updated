import { Course } from '../courses/course.entity';
import { Profile } from '../profiles/profile.entity';
import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  // One student can have exactly one profile.
  @OneToOne(() => Profile, (profile) => profile.student, { cascade: true })
  profile: Profile;

  // Many students can enroll in many courses.
  // @JoinTable is placed on one side only; TypeORM creates the join table.
  @ManyToMany(() => Course, (course) => course.students)
  @JoinTable({ name: 'student_courses_course' })
  courses: Course[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
