import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'Database Design' })
  @IsString()
  @MinLength(2)
  title: string;

  @ApiProperty({ example: 'DBD101' })
  @IsString()
  @MinLength(2)
  code: string;
}
