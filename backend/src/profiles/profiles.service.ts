import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Student } from '../students/student.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './profile.entity';
import { throwDebuggableError } from '../common/utils/debug-error.util';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profile)
    private readonly profileRepo: Repository<Profile>,
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
  ) {}

  async create(dto: CreateProfileDto) {
    try {
      const student = await this.studentRepo.findOneOrFail({ where: { id: dto.studentId } });
      const profile = this.profileRepo.create({ bio: dto.bio, avatarUrl: dto.avatarUrl, student });
      return await this.profileRepo.save(profile);
    } catch (error) {
      throw this.handleDatabaseError(error, 'Unable to create profile');
    }
  }

  async findAll(query: SearchQueryDto) {
    try {
      const search = query.search?.trim();
      return await this.profileRepo.find({
        where: search ? [{ bio: Like(`%${search}%`) }] : undefined,
        relations: ['student'],
        order: { bio: 'ASC' },
      });
    } catch (error) {
      throw this.handleDatabaseError(error, 'Unable to load profiles');
    }
  }

  async findOne(id: string) {
    try {
      return await this.profileRepo.findOneOrFail({ where: { id }, relations: ['student'] });
    } catch {
      throw new NotFoundException('Profile not found');
    }
  }

  async update(id: string, dto: UpdateProfileDto) {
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
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to update profile');
    }
  }

  async remove(id: string) {
    try {
      const profile = await this.findOne(id);
      await this.profileRepo.remove(profile);
      return { message: 'Profile deleted successfully' };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw this.handleDatabaseError(error, 'Unable to delete profile');
    }
  }

  private handleDatabaseError(error: unknown, fallbackMessage: string) {
    const dbError = error as { code?: string };
    if (dbError.code === 'ER_DUP_ENTRY') {
      return new ConflictException('Student already has a profile');
    }

    return throwDebuggableError(error, fallbackMessage);
  }
}
