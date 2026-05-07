import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfileIdParamDto } from './dto/profile-id-param.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';

@ApiBearerAuth('JWT-auth')
@ApiTags('Profiles')
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Roles('admin')
  @Post()
  @ApiOperation({ summary: 'Create profile' })
  create(@Body() dto: CreateProfileDto) { return this.profilesService.create(dto); }

  @Get()
  @ApiOperation({ summary: 'List profiles with students' })
  findAll(@Query() query: SearchQueryDto) { return this.profilesService.findAll(query); }

  @Get(':id')
  @ApiOperation({ summary: 'Get profile by UUID' })
  findOne(@Param() params: ProfileIdParamDto) { return this.profilesService.findOne(params.id); }

  @Roles('admin')
  @Patch(':id')
  @ApiOperation({ summary: 'Update profile' })
  update(@Param() params: ProfileIdParamDto, @Body() dto: UpdateProfileDto) { return this.profilesService.update(params.id, dto); }

  @Roles('admin')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete profile' })
  remove(@Param() params: ProfileIdParamDto) { return this.profilesService.remove(params.id); }
}
