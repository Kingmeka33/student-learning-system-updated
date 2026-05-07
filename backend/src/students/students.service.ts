import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Course } from '../courses/course.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './student.entity';
import { throwDebuggableError } from '../common/utils/debug-error.util';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student) private readonly studentRepo: Repository<Student>,
    @InjectRepository(Course) private readonly courseRepo: Repository<Course>,
  ) {}

  async create(dto: CreateStudentDto) {
    try {
      const student = this.studentRepo.create(dto);
      return await this.studentRepo.save(student);
    } catch (error) { throw this.handleDatabaseError(error, 'Unable to create student'); }
  }

  async findAll(query: SearchQueryDto) {
    try {
      const search = query.search?.trim();
      return await this.studentRepo.find({
        where: search ? [{ name: Like(`%${search}%`) }, { email: Like(`%${search}%`) }] : undefined,
        relations: ['profile', 'courses'],
        order: { createdAt: 'DESC' },
      });
    } catch (error) { throw this.handleDatabaseError(error, 'Unable to load students'); }
  }

  async findOne(id: string) {
    try {
      const student = await this.studentRepo.findOne({ where: { id }, relations: ['profile', 'courses'] });
      if (!student) throw new NotFoundException('Student not found');
      return student;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to load student');
    }
  }

  async update(id: string, dto: UpdateStudentDto) {
    try {
      const student = await this.studentRepo.preload({ id, ...dto });
      if (!student) throw new NotFoundException('Student not found');
      return await this.studentRepo.save(student);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to update student');
    }
  }

  async remove(id: string) {
    try {
      const student = await this.findOne(id);
      await this.studentRepo.remove(student);
      return { message: 'Student deleted successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to delete student');
    }
  }

  async enroll(studentId: string, courseId: string) {
    try {
      const student = await this.findOne(studentId);
      const course = await this.courseRepo.findOne({ where: { id: courseId } });
      if (!course) throw new NotFoundException('Course not found');

      student.courses = student.courses ?? [];
      const alreadyEnrolled = student.courses.some((item) => item.id === course.id);
      if (alreadyEnrolled) throw new ConflictException('Student is already enrolled in this course');

      student.courses.push(course);
      return await this.studentRepo.save(student);
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ConflictException) throw error;
      throw this.handleDatabaseError(error, 'Unable to enroll student');
    }
  }

  async removeEnrollment(studentId: string, courseId: string) {
    try {
      const student = await this.findOne(studentId);
      student.courses = (student.courses ?? []).filter((course) => course.id !== courseId);
      return await this.studentRepo.save(student);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to remove enrollment');
    }
  }

  private handleDatabaseError(error: unknown, fallbackMessage: string) {
    const dbError = error as { code?: string };
    if (dbError.code === 'ER_DUP_ENTRY') {
      return new ConflictException('Duplicate student email already exists');
    }

    return throwDebuggableError(error, fallbackMessage);
  }
}
