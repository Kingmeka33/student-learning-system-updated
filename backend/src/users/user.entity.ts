import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export type UserRole = 'admin' | 'student';

@Entity('app_user')
export class User {
  @ApiProperty({ example: '4c962f9a-c3fe-41cc-b4a9-9d3d6f8a29b1' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Admin User' })
  @Column()
  name: string;

  @ApiProperty({ example: 'admin@example.com' })
  @Column({ unique: true })
  email: string;

  // Stored as a hash. Never return this field in API responses.
  @Column()
  passwordHash: string;

  @ApiProperty({ example: 'admin', enum: ['admin', 'student'] })
  @Column({ type: 'varchar', length: 20, default: 'student' })
  role: UserRole;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
