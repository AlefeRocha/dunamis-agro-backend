import { IsNotEmpty, IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateVegetableTypeDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  days_to_harvest?: number;

  @IsString()
  @IsOptional()
  planting_season?: string;

  @IsString()
  @IsOptional()
  care_instructions?: string;
}
