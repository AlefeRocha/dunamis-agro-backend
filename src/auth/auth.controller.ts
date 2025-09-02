import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    try {
      console.log('🔥 AUTH CONTROLLER - Login request received');
      console.log('LoginDto received:', loginDto);
      console.log('CPF from DTO:', loginDto.cpf);
      console.log('Password from DTO (length):', loginDto.password?.length);
      
      const result = await this.authService.login(loginDto.cpf, loginDto.password);
      console.log('✅ Login successful');
      return result;
    } catch (error) {
      console.error('❌ AUTH CONTROLLER ERROR:', error.message);
      console.error('Full error:', error);
      throw error;
    }
  }

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }
}
