import { SearchQueryDto } from '../common/dto/search-query.dto';
import { CreateStudentDto } from './dto/create-student.dto';
import { EnrollmentParamDto } from './dto/enrollment-param.dto';
import { StudentIdParamDto } from './dto/student-id-param.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { StudentsService } from './students.service';
export declare class StudentsController {
    private readonly studentsService;
    constructor(studentsService: StudentsService);
    create(dto: CreateStudentDto): Promise<import("./student.entity").Student>;
    findAll(query: SearchQueryDto): Promise<import("./student.entity").Student[]>;
    findOne(params: StudentIdParamDto): Promise<import("./student.entity").Student>;
    update(params: StudentIdParamDto, dto: UpdateStudentDto): Promise<import("./student.entity").Student>;
    remove(params: StudentIdParamDto): Promise<{
        message: string;
    }>;
    enroll(params: EnrollmentParamDto): Promise<import("./student.entity").Student>;
    removeEnrollment(params: EnrollmentParamDto): Promise<import("./student.entity").Student>;
}
