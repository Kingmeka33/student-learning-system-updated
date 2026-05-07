import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

// Reusable route parameter DTO for endpoints that receive a UUID id.
export class IdParamDto {
  @ApiProperty({ example: '0d3f6a85-6fc7-4c92-8c02-e8f8c4b2c123' })
  @IsUUID()
  id: string;
}
