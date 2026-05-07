import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

// Reusable query DTO for simple search endpoints.
export class SearchQueryDto {
  @ApiPropertyOptional({ example: 'math', description: 'Optional search text' })
  @IsOptional()
  @IsString()
  search?: string;
}
