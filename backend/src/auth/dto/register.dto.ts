import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from '../../users/user.entity';

export class RegisterDto {
  @ApiProperty({ example: 'Emeka Oramalu' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'emeka@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123!' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'student', enum: ['admin', 'student'], required: false })
  @IsOptional()
  @IsIn(['admin', 'student'])
  role?: UserRole;
}
