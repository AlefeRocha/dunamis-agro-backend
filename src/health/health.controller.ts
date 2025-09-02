import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller('health')
export class HealthController {
  constructor(private configService: ConfigService) {}

  @Get()
  getHealth() {
    return {
      status: 'OK',
      message: 'Dunamis Agro NestJS API is running',
      timestamp: new Date().toISOString(),
      environment: this.configService.get('NODE_ENV'),
    };
  }
}
