import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { CourseIdParamDto } from './dto/course-id-param.dto';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CoursesService } from './courses.service';

@ApiBearerAuth('JWT-auth')
@ApiTags('Courses')
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Roles('admin')
  @Post()
  @ApiOperation({ summary: 'Create course' })
  create(@Body() dto: CreateCourseDto) { return this.coursesService.create(dto); }

  @Get()
  @ApiOperation({ summary: 'List courses with assignments and students' })
  findAll(@Query() query: SearchQueryDto) { return this.coursesService.findAll(query); }

  @Get(':id')
  @ApiOperation({ summary: 'Get course by UUID' })
  findOne(@Param() params: CourseIdParamDto) { return this.coursesService.findOne(params.id); }

  @Roles('admin')
  @Patch(':id')
  @ApiOperation({ summary: 'Update course' })
  update(@Param() params: CourseIdParamDto, @Body() dto: UpdateCourseDto) { return this.coursesService.update(params.id, dto); }

  @Roles('admin')
  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete course' })
  remove(@Param() params: CourseIdParamDto) { return this.coursesService.remove(params.id); }
}
