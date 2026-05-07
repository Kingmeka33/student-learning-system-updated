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
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const student_entity_1 = require("../students/student.entity");
const profile_entity_1 = require("./profile.entity");
const debug_error_util_1 = require("../common/utils/debug-error.util");
let ProfilesService = class ProfilesService {
    constructor(profileRepo, studentRepo) {
        this.profileRepo = profileRepo;
        this.studentRepo = studentRepo;
    }
    async create(dto) {
        try {
            const student = await this.studentRepo.findOneOrFail({ where: { id: dto.studentId } });
            const profile = this.profileRepo.create({ bio: dto.bio, avatarUrl: dto.avatarUrl, student });
            return await this.profileRepo.save(profile);
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to create profile');
        }
    }
    async findAll(query) {
        try {
            const search = query.search?.trim();
            return await this.profileRepo.find({
                where: search ? [{ bio: (0, typeorm_2.Like)(`%${search}%`) }] : undefined,
                relations: ['student'],
                order: { bio: 'ASC' },
            });
        }
        catch (error) {
            throw this.handleDatabaseError(error, 'Unable to load profiles');
        }
    }
    async findOne(id) {
        try {
            return await this.profileRepo.findOneOrFail({ where: { id }, relations: ['student'] });
        }
        catch {
            throw new common_1.NotFoundException('Profile not found');
        }
    }
    async update(id, dto) {
        try {
            const profile = await this.findOne(id);
            const student = dto.studentId
                ? await this.studentRepo.findOneOrFail({ where: { id: dto.studentId } })
                : profile.student;
            Object.assign(profile, {
                bio: dto.bio ?? profile.bio,
                avatarUrl: dto.avatarUrl ?? profile.avatarUrl,
                student,
            });
            return await this.profileRepo.save(profile);
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to update profile');
        }
    }
    async remove(id) {
        try {
            const profile = await this.findOne(id);
            await this.profileRepo.remove(profile);
            return { message: 'Profile deleted successfully' };
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw this.handleDatabaseError(error, 'Unable to delete profile');
        }
    }
    handleDatabaseError(error, fallbackMessage) {
        const dbError = error;
        if (dbError.code === 'ER_DUP_ENTRY') {
            return new common_1.ConflictException('Student already has a profile');
        }
        return (0, debug_error_util_1.throwDebuggableError)(error, fallbackMessage);
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(profile_entity_1.Profile)),
    __param(1, (0, typeorm_1.InjectRepository)(student_entity_1.Student)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map