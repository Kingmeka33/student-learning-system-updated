import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../common/decorators/roles.decorator';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { CreateStudentDto } from './dto/create-student.dto';
import { EnrollmentParamDto } from './dto/enrollment-param.dto';
import { StudentIdParamDto } from './dto/student-id-param.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { StudentsService } from './students.service';

@ApiBearerAuth('JWT-auth')
@ApiTags('Students')
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Roles('admin')
  @Post()
  @ApiOperation({ summary: 'Create a student' })
  create(@Body() dto: CreateStudentDto) { return this.studentsService.create(dto); }

  @Get()
  @ApiOperation({ summary: 'List students with profile and courses' })
  findAll(@Query() query: SearchQueryDto) { return this.studentsService.findAll(query); }

  @Get(':id')
  @ApiOperation({ summary: 'Get one student by UUID' })
  findOne(@Param() params: StudentIdParamDto) { return this.studentsService.findOne(params.id); }

  @Roles('admin')
  @Patch(':id')
  @ApiOperation({ summary: 'Update a student' })
  update(@Param() params: StudentIdParamDto, @Body() dto: UpdateStudentDto) { return this.studentsService.update(params.id, dto); }

  @Roles('admin')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a student' })
  remove(@Param() params: StudentIdParamDto) { return this.studentsService.remove(params.id); }

  @Roles('admin')
  @Post(':studentId/courses/:courseId')
  @ApiOperation({ summary: 'Enroll a student into a course; duplicate enrollments are blocked' })
  enroll(@Param() params: EnrollmentParamDto) { return this.studentsService.enroll(params.studentId, params.courseId); }

  @Roles('admin')
  @Delete(':studentId/courses/:courseId')
  @ApiOperation({ summary: 'Remove a student from a course' })
  removeEnrollment(@Param() params: EnrollmentParamDto) { return this.studentsService.removeEnrollment(params.studentId, params.courseId); }
}
