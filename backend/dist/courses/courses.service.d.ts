import { Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Course } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
export declare class CoursesService {
    private readonly courseRepo;
    constructor(courseRepo: Repository<Course>);
    create(dto: CreateCourseDto): Promise<Course>;
    findAll(query: SearchQueryDto): Promise<Course[]>;
    findOne(id: string): Promise<Course>;
    update(id: string, dto: UpdateCourseDto): Promise<Course>;
    remove(id: string): Promise<{
        message: string;
    }>;
    private handleDatabaseError;
}
