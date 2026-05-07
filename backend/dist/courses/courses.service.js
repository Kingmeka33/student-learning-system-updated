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
exports.CoursesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const course_entity_1 = require("./course.entity");
const debug_error_util_1 = require("../common/utils/debug-error.util");
let CoursesService = class CoursesService {
    constructor(courseRepo) {
        this.courseRepo = courseRepo;
    }
    async create(dto) {
        try {
            return await this.courseRepo.save(this.courseRepo.create(dto));
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to create course');
        }
    }
    async findAll(query) {
        try {
            const search = query.search?.trim();
            return await this.courseRepo.find({
                where: search ? [{ title: (0, typeorm_2.Like)(`%${search}%`) }, { code: (0, typeorm_2.Like)(`%${search}%`) }] : undefined,
                relations: ['assignments', 'students'],
                order: { createdAt: 'DESC' },
            });
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to load courses');
        }
    }
    async findOne(id) {
        try {
            const course = await this.courseRepo.findOne({ where: { id }, relations: ['assignments', 'students'] });
            if (!course)
                throw new common_1.NotFoundException('Course not found');
            return course;
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to load course');
        }
    }
    async update(id, dto) {
        try {
            const course = await this.courseRepo.preload({ id, ...dto });
            if (!course)
                throw new common_1.NotFoundException('Course not found');
            return await this.courseRepo.save(course);
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to update course');
        }
    }
    async remove(id) {
        try {
            await this.findOne(id);
            await this.courseRepo.softDelete(id);
            return { message: 'Course soft deleted successfully' };
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to delete course');
        }
    }
    handleDatabaseError(error, fallbackMessage) {
        const dbError = error;
        if (dbError.code === 'ER_DUP_ENTRY') {
            return new common_1.ConflictException('Duplicate course code already exists');
        }
        return (0, debug_error_util_1.throwDebuggableError)(error, fallbackMessage);
    }
};
exports.CoursesService = CoursesService;
exports.CoursesService = CoursesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(course_entity_1.Course)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CoursesService);
//# sourceMappingURL=courses.service.js.map