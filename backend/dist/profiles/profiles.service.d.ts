import { Repository } from 'typeorm';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { Student } from '../students/student.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './profile.entity';
export declare class ProfilesService {
    private readonly profileRepo;
    private readonly studentRepo;
    constructor(profileRepo: Repository<Profile>, studentRepo: Repository<Student>);
    create(dto: CreateProfileDto): Promise<Profile>;
    findAll(query: SearchQueryDto): Promise<Profile[]>;
    findOne(id: string): Promise<Profile>;
    update(id: string, dto: UpdateProfileDto): Promise<Profile>;
    remove(id: string): Promise<{
        message: string;
    }>;
    private handleDatabaseError;
}
