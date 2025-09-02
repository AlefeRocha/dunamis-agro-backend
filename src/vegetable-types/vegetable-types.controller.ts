import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { VegetableTypesService } from './vegetable-types.service';
import { CreateVegetableTypeDto } from './dto/create-vegetable-type.dto';
import { UpdateVegetableTypeDto } from './dto/update-vegetable-type.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('vegetable-types')
@UseGuards(JwtAuthGuard)
export class VegetableTypesController {
  constructor(private readonly vegetableTypesService: VegetableTypesService) {}

  @Post()
  create(@Body() createVegetableTypeDto: CreateVegetableTypeDto) {
    return this.vegetableTypesService.create(createVegetableTypeDto);
  }

  @Get()
  findAll() {
    return this.vegetableTypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vegetableTypesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVegetableTypeDto: UpdateVegetableTypeDto) {
    return this.vegetableTypesService.update(id, updateVegetableTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vegetableTypesService.remove(id);
  }
}
