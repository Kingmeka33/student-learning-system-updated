import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsString, IsUUID, MinLength } from 'class-validator';

export class CreateAssignmentDto {
  @ApiProperty({ example: 'ERD Relationship Design' })
  @IsString()
  @MinLength(2)
  title: string;

  @ApiProperty({ example: '2026-05-30' })
  @IsDateString()
  dueDate: string;

  @ApiProperty({ description: 'Course UUID this assignment belongs to' })
  @IsUUID()
  courseId: string;
}
