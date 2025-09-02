import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Debug middleware to log all requests
  app.use((req, res, next) => {
    console.log(`📥 ${req.method} ${req.url}`);
    console.log('Request body:', req.body);
    next();
  });

  // Security
  app.use(helmet());

  // CORS
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:5000', 'http://localhost:5173'],
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global prefix
  app.setGlobalPrefix('api');

  const port = configService.get('PORT') || 3003;
  await app.listen(port, '0.0.0.0');

  console.log(`🚀 Dunamis Agro NestJS API running on port ${port}`);
  console.log(`📱 Environment: ${configService.get('NODE_ENV')}`);
  console.log(`🔗 Health check: http://localhost:${port}/api/health`);
  
  // Debug Supabase connection
  console.log('Supabase URL:', configService.get('SUPABASE_URL'));
  console.log('Supabase Key exists:', !!configService.get('SUPABASE_SERVICE_ROLE_KEY'));
}

bootstrap();
