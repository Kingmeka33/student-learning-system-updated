import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @ApiProperty({ example: 'Emeka Oramalu' })
  @IsString()
  @MinLength(2)
  name: string;

  @ApiProperty({ example: 'emeka@example.com' })
  @IsEmail()
  email: string;
}
