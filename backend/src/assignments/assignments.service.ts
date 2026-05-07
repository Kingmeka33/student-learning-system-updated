import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Course } from '../courses/course.entity';
import { Assignment } from './assignment.entity';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { throwDebuggableError } from '../common/utils/debug-error.util';

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepo: Repository<Assignment>,
    @InjectRepository(Course)
    private readonly courseRepo: Repository<Course>,
  ) {}

  async create(dto: CreateAssignmentDto) {
    try {
      const course = await this.courseRepo.findOneOrFail({ where: { id: dto.courseId } });
      const assignment = this.assignmentRepo.create({ title: dto.title, dueDate: dto.dueDate, course });
      return await this.assignmentRepo.save(assignment);
    } catch (error) {
      throw this.handleDatabaseError(error, 'Unable to create assignment');
    }
  }

  async findAll(query: SearchQueryDto) {
    try {
      const search = query.search?.trim();
      return await this.assignmentRepo.find({
        where: search ? [{ title: Like(`%${search}%`) }] : undefined,
        relations: ['course'],
        order: { dueDate: 'ASC' },
      });
    } catch (error) {
      throw this.handleDatabaseError(error, 'Unable to load assignments');
    }
  }

  async findOne(id: string) {
    try {
      return await this.assignmentRepo.findOneOrFail({ where: { id }, relations: ['course'] });
    } catch {
      throw new NotFoundException('Assignment not found');
    }
  }

  async update(id: string, dto: UpdateAssignmentDto) {
    try {
      const assignment = await this.findOne(id);
      const course = dto.courseId
        ? await this.courseRepo.findOneOrFail({ where: { id: dto.courseId } })
        : assignment.course;

      Object.assign(assignment, {
        title: dto.title ?? assignment.title,
        dueDate: dto.dueDate ?? assignment.dueDate,
        course,
      });

      return await this.assignmentRepo.save(assignment);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to update assignment');
    }
  }

  async remove(id: string) {
    try {
      const assignment = await this.findOne(id);
      await this.assignmentRepo.remove(assignment);
      return { message: 'Assignment deleted successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to delete assignment');
    }
  }

  private handleDatabaseError(error: unknown, fallbackMessage: string) {
    return throwDebuggableError(error, fallbackMessage);
  }
}
