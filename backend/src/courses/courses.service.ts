import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Course } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { throwDebuggableError } from '../common/utils/debug-error.util';

@Injectable()
export class CoursesService {
  constructor(@InjectRepository(Course) private readonly courseRepo: Repository<Course>) {}

  async create(dto: CreateCourseDto) {
    try { return await this.courseRepo.save(this.courseRepo.create(dto)); }
    catch (error) { throw this.handleDatabaseError(error, 'Unable to create course'); }
  }

  async findAll(query: SearchQueryDto) {
    try {
      const search = query.search?.trim();
      return await this.courseRepo.find({
        where: search ? [{ title: Like(`%${search}%`) }, { code: Like(`%${search}%`) }] : undefined,
        relations: ['assignments', 'students'],
        order: { createdAt: 'DESC' },
      });
    } catch (error) { throw this.handleDatabaseError(error, 'Unable to load courses'); }
  }

  async findOne(id: string) {
    try {
      const course = await this.courseRepo.findOne({ where: { id }, relations: ['assignments', 'students'] });
      if (!course) throw new NotFoundException('Course not found');
      return course;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to load course');
    }
  }

  async update(id: string, dto: UpdateCourseDto) {
    try {
      const course = await this.courseRepo.preload({ id, ...dto });
      if (!course) throw new NotFoundException('Course not found');
      return await this.courseRepo.save(course);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to update course');
    }
  }

  async remove(id: string) {
    try {
      await this.findOne(id);
      await this.courseRepo.softDelete(id);
      return { message: 'Course soft deleted successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to delete course');
    }
  }

  private handleDatabaseError(error: unknown, fallbackMessage: string) {
    const dbError = error as { code?: string };
    if (dbError.code === 'ER_DUP_ENTRY') {
      return new ConflictException('Duplicate course code already exists');
    }

    return throwDebuggableError(error, fallbackMessage);
  }
}
