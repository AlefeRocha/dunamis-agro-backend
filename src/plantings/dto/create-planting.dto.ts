import { IsNotEmpty, IsString, IsDateString, IsOptional, IsUUID } from 'class-validator';

export class CreatePlantingDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsUUID()
  @IsNotEmpty()
  vegetable_type_id: string;

  @IsUUID()
  @IsNotEmpty()
  bed_id: string;

  @IsDateString()
  @IsNotEmpty()
  planting_date: string;

  @IsDateString()
  @IsOptional()
  expected_harvest_date?: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsUUID()
  @IsNotEmpty()
  user_id: string;
}
