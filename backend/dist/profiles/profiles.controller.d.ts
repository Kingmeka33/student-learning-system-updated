import { SearchQueryDto } from '../common/dto/search-query.dto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfileIdParamDto } from './dto/profile-id-param.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
export declare class ProfilesController {
    private readonly profilesService;
    constructor(profilesService: ProfilesService);
    create(dto: CreateProfileDto): Promise<import("./profile.entity").Profile>;
    findAll(query: SearchQueryDto): Promise<import("./profile.entity").Profile[]>;
    findOne(params: ProfileIdParamDto): Promise<import("./profile.entity").Profile>;
    update(params: ProfileIdParamDto, dto: UpdateProfileDto): Promise<import("./profile.entity").Profile>;
    remove(params: ProfileIdParamDto): Promise<{
        message: string;
    }>;
}
