import { SearchQueryDto } from '../common/dto/search-query.dto';
import { AssignmentIdParamDto } from './dto/assignment-id-param.dto';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { AssignmentsService } from './assignments.service';
export declare class AssignmentsController {
    private readonly assignmentsService;
    constructor(assignmentsService: AssignmentsService);
    create(dto: CreateAssignmentDto): Promise<import("./assignment.entity").Assignment>;
    findAll(query: SearchQueryDto): Promise<import("./assignment.entity").Assignment[]>;
    findOne(params: AssignmentIdParamDto): Promise<import("./assignment.entity").Assignment>;
    update(params: AssignmentIdParamDto, dto: UpdateAssignmentDto): Promise<import("./assignment.entity").Assignment>;
    remove(params: AssignmentIdParamDto): Promise<{
        message: string;
    }>;
}
