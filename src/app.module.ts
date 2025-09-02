import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PlantingsModule } from './plantings/plantings.module';
import { VegetableTypesModule } from './vegetable-types/vegetable-types.module';
import { BedsModule } from './beds/beds.module';
import { SupabaseModule } from './supabase/supabase.module';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests per minute
      },
    ]),
    SupabaseModule,
    AuthModule,
    UsersModule,
    PlantingsModule,
    VegetableTypesModule,
    BedsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
