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
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const course_entity_1 = require("../courses/course.entity");
const student_entity_1 = require("./student.entity");
const debug_error_util_1 = require("../common/utils/debug-error.util");
let StudentsService = class StudentsService {
    constructor(studentRepo, courseRepo) {
        this.studentRepo = studentRepo;
        this.courseRepo = courseRepo;
    }
    async create(dto) {
        try {
            const student = this.studentRepo.create(dto);
            return await this.studentRepo.save(student);
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to create student');
        }
    }
    async findAll(query) {
        try {
            const search = query.search?.trim();
            return await this.studentRepo.find({
                where: search ? [{ name: (0, typeorm_2.Like)(`%${search}%`) }, { email: (0, typeorm_2.Like)(`%${search}%`) }] : undefined,
                relations: ['profile', 'courses'],
                order: { createdAt: 'DESC' },
            });
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to load students');
        }
    }
    async findOne(id) {
        try {
            const student = await this.studentRepo.findOne({ where: { id }, relations: ['profile', 'courses'] });
            if (!student)
                throw new common_1.NotFoundException('Student not found');
            return student;
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to load student');
        }
    }
    async update(id, dto) {
        try {
            const student = await this.studentRepo.preload({ id, ...dto });
            if (!student)
                throw new common_1.NotFoundException('Student not found');
            return await this.studentRepo.save(student);
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to update student');
        }
    }
    async remove(id) {
        try {
            const student = await this.findOne(id);
            await this.studentRepo.remove(student);
            return { message: 'Student deleted successfully' };
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to delete student');
        }
    }
    async enroll(studentId, courseId) {
        try {
            const student = await this.findOne(studentId);
            const course = await this.courseRepo.findOne({ where: { id: courseId } });
            if (!course)
                throw new common_1.NotFoundException('Course not found');
            student.courses = student.courses ?? [];
            const alreadyEnrolled = student.courses.some((item) => item.id === course.id);
            if (alreadyEnrolled)
                throw new common_1.ConflictException('Student is already enrolled in this course');
            student.courses.push(course);
            return await this.studentRepo.save(student);
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException || error instanceof common_1.ConflictException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to enroll student');
        }
    }
    async removeEnrollment(studentId, courseId) {
        try {
            const student = await this.findOne(studentId);
            student.courses = (student.courses ?? []).filter((course) => course.id !== courseId);
            return await this.studentRepo.save(student);
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to remove enrollment');
        }
    }
    handleDatabaseError(error, fallbackMessage) {
        const dbError = error;
        if (dbError.code === 'ER_DUP_ENTRY') {
            return new common_1.ConflictException('Duplicate student email already exists');
        }
        return (0, debug_error_util_1.throwDebuggableError)(error, fallbackMessage);
    }
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(student_entity_1.Student)),
    __param(1, (0, typeorm_1.InjectRepository)(course_entity_1.Course)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], StudentsService);
//# sourceMappingURL=students.service.js.map