import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, IsUUID, MinLength } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({ example: 'Final-year IT student interested in cloud and data engineering.' })
  @IsString()
  @MinLength(2)
  bio: string;

  @ApiPropertyOptional({ example: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1' })
  @IsOptional()
  @IsUrl()
  avatarUrl?: string;

  @ApiProperty({ description: 'Student UUID that owns this profile' })
  @IsUUID()
  studentId: string;
}
