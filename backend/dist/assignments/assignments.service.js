"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const course_entity_1 = require("../courses/course.entity");
const assignment_entity_1 = require("./assignment.entity");
const debug_error_util_1 = require("../common/utils/debug-error.util");
let AssignmentsService = class AssignmentsService {
    constructor(assignmentRepo, courseRepo) {
        this.assignmentRepo = assignmentRepo;
        this.courseRepo = courseRepo;
    }
    async create(dto) {
        try {
            const course = await this.courseRepo.findOneOrFail({ where: { id: dto.courseId } });
            const assignment = this.assignmentRepo.create({ title: dto.title, dueDate: dto.dueDate, course });
            return await this.assignmentRepo.save(assignment);
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to create assignment');
        }
    }
    async findAll(query) {
        try {
            const search = query.search?.trim();
            return await this.assignmentRepo.find({
                where: search ? [{ title: (0, typeorm_2.Like)(`%${search}%`) }] : undefined,
                relations: ['course'],
                order: { dueDate: 'ASC' },
            });
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to load assignments');
        }
    }
    async findOne(id) {
        try {
            return await this.assignmentRepo.findOneOrFail({ where: { id }, relations: ['course'] });
        }
        catch {
            throw new common_1.NotFoundException('Assignment not found');
        }
    }
    async update(id, dto) {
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
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to update assignment');
        }
    }
    async remove(id) {
        try {
            const assignment = await this.findOne(id);
            await this.assignmentRepo.remove(assignment);
            return { message: 'Assignment deleted successfully' };
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to delete assignment');
        }
    }
    handleDatabaseError(error, fallbackMessage) {
        return (0, debug_error_util_1.throwDebuggableError)(error, fallbackMessage);
    }
};
exports.AssignmentsService = AssignmentsService;
exports.AssignmentsService = AssignmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(assignment_entity_1.Assignment)),
    __param(1, (0, typeorm_1.InjectRepository)(course_entity_1.Course)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AssignmentsService);
//# sourceMappingURL=assignments.service.js.map