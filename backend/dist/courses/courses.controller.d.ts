import { SearchQueryDto } from '../common/dto/search-query.dto';
import { CourseIdParamDto } from './dto/course-id-param.dto';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CoursesService } from './courses.service';
export declare class CoursesController {
    private readonly coursesService;
    constructor(coursesService: CoursesService);
    create(dto: CreateCourseDto): Promise<import("./course.entity").Course>;
    findAll(query: SearchQueryDto): Promise<import("./course.entity").Course[]>;
    findOne(params: CourseIdParamDto): Promise<import("./course.entity").Course>;
    update(params: CourseIdParamDto, dto: UpdateCourseDto): Promise<import("./course.entity").Course>;
    remove(params: CourseIdParamDto): Promise<{
        message: string;
    }>;
}
