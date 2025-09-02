import { Module } from '@nestjs/common';
import { VegetableTypesService } from './vegetable-types.service';
import { VegetableTypesController } from './vegetable-types.controller';

@Module({
  controllers: [VegetableTypesController],
  providers: [VegetableTypesService],
})
export class VegetableTypesModule {}
