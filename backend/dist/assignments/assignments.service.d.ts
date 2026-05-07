import { Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Course } from '../courses/course.entity';
import { Assignment } from './assignment.entity';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
export declare class AssignmentsService {
    private readonly assignmentRepo;
    private readonly courseRepo;
    constructor(assignmentRepo: Repository<Assignment>, courseRepo: Repository<Course>);
    create(dto: CreateAssignmentDto): Promise<Assignment>;
    findAll(query: SearchQueryDto): Promise<Assignment[]>;
    findOne(id: string): Promise<Assignment>;
    update(id: string, dto: UpdateAssignmentDto): Promise<Assignment>;
    remove(id: string): Promise<{
        message: string;
    }>;
    private handleDatabaseError;
}
