import { Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Course } from '../courses/course.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './student.entity';
export declare class StudentsService {
    private readonly studentRepo;
    private readonly courseRepo;
    constructor(studentRepo: Repository<Student>, courseRepo: Repository<Course>);
    create(dto: CreateStudentDto): Promise<Student>;
    findAll(query: SearchQueryDto): Promise<Student[]>;
    findOne(id: string): Promise<Student>;
    update(id: string, dto: UpdateStudentDto): Promise<Student>;
    remove(id: string): Promise<{
        message: string;
    }>;
    enroll(studentId: string, courseId: string): Promise<Student>;
    removeEnrollment(studentId: string, courseId: string): Promise<Student>;
    private handleDatabaseError;
}
