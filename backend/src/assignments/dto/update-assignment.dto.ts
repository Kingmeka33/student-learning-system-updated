import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString, IsUUID, MinLength } from 'class-validator';

export class UpdateAssignmentDto {
  @ApiPropertyOptional({ example: 'Updated Assignment Title' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  title?: string;

  @ApiPropertyOptional({ example: '2026-06-15' })
  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @ApiPropertyOptional({ description: 'Move assignment to another course UUID' })
  @IsOptional()
  @IsUUID()
  courseId?: string;
}
