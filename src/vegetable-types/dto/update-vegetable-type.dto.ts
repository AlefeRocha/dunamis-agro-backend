import { PartialType } from '@nestjs/mapped-types';
import { CreateVegetableTypeDto } from './create-vegetable-type.dto';

export class UpdateVegetableTypeDto extends PartialType(CreateVegetableTypeDto) {}
