import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { AssignmentIdParamDto } from './dto/assignment-id-param.dto';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { AssignmentsService } from './assignments.service';

@ApiBearerAuth('JWT-auth')
@ApiTags('Assignments')
@Controller('assignments')
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Roles('admin')
  @Post()
  @ApiOperation({ summary: 'Create assignment' })
  create(@Body() dto: CreateAssignmentDto) { return this.assignmentsService.create(dto); }

  @Get()
  @ApiOperation({ summary: 'List assignments with course' })
  findAll(@Query() query: SearchQueryDto) { return this.assignmentsService.findAll(query); }

  @Get(':id')
  @ApiOperation({ summary: 'Get assignment by UUID' })
  findOne(@Param() params: AssignmentIdParamDto) { return this.assignmentsService.findOne(params.id); }

  @Roles('admin')
  @Patch(':id')
  @ApiOperation({ summary: 'Update assignment' })
  update(@Param() params: AssignmentIdParamDto, @Body() dto: UpdateAssignmentDto) { return this.assignmentsService.update(params.id, dto); }

  @Roles('admin')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete assignment' })
  remove(@Param() params: AssignmentIdParamDto) { return this.assignmentsService.remove(params.id); }
}
