import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { User } from '../users/user.entity';
import { throwDebuggableError } from '../common/utils/debug-error.util';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    try {
      const existingUser = await this.userRepo.findOne({ where: { email: dto.email } });
      if (existingUser) throw new ConflictException('Email is already registered');

      const passwordHash = await bcrypt.hash(dto.password, 10);
      const user = this.userRepo.create({
        name: dto.name,
        email: dto.email,
        passwordHash,
        role: dto.role ?? 'student',
      });

      const savedUser = await this.userRepo.save(user);
      return this.createAuthResponse(savedUser);
    } catch (error) {
      throwDebuggableError(error, 'Unable to register account');
    }
  }

  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid email or password');

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) throw new UnauthorizedException('Invalid email or password');

    return this.createAuthResponse(user);
  }

  private createAuthResponse(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role, name: user.name };
    return {
      accessToken: this.jwtService.sign(payload),
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  }
}
