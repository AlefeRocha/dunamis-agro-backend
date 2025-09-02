import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(cpf: string, password: string): Promise<any> {
    const user = await this.usersService.findByCpf(cpf);
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(cpf: string, password: string): Promise<{ access_token: string; user: any }> {
    try {
      console.log('=== LOGIN ATTEMPT ===');
      console.log('CPF received:', cpf);
      console.log('Password received (length):', password?.length);
      
      // Find user by CPF
      const user = await this.usersService.findByCpf(cpf);
      
      if (!user) {
        console.log('❌ User not found for CPF:', cpf);
        throw new UnauthorizedException('Invalid credentials');
      }

      console.log('✅ User found:', { id: user.id, cpf: user.cpf, name: user.name });
      console.log('Password hash from DB:', user.password?.substring(0, 20) + '...');
      
      // Verify password with bcrypt
      const isPasswordValid = await bcrypt.compare(password, user.password);
      
      console.log('Password comparison result:', isPasswordValid);
      
      if (!isPasswordValid) {
        console.log('❌ Password invalid for user:', cpf);
        throw new UnauthorizedException('Invalid credentials');
      }

      console.log('✅ Password valid, generating token...');
      
      // Generate JWT token
      const payload = { sub: user.id, cpf: user.cpf, role: user.role };
      const access_token = this.jwtService.sign(payload);

      console.log('✅ Token generated successfully');
      
      return {
        access_token,
        user: {
          id: user.id,
          cpf: user.cpf,
          name: user.name,
          role: user.role,
        },
      };
    } catch (error) {
      console.error('❌ Login error:', error.message);
      throw error;
    }
  }

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new UnauthorizedException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    const { password, ...result } = user;
    return result;
  }
}
