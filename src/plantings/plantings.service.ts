import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreatePlantingDto } from './dto/create-planting.dto';
import { UpdatePlantingDto } from './dto/update-planting.dto';

@Injectable()
export class PlantingsService {
  constructor(private supabaseService: SupabaseService) {}

  async create(createPlantingDto: CreatePlantingDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('plantings')
      .insert([createPlantingDto])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create planting: ${error.message}`);
    }

    return data;
  }

  async findAll() {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('plantings')
      .select('*');

    if (error) {
      throw new Error(`Failed to fetch plantings: ${error.message}`);
    }

    return data;
  }

  async findOne(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('plantings')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new NotFoundException(`Planting with ID ${id} not found`);
    }

    return data;
  }

  async update(id: string, updatePlantingDto: UpdatePlantingDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('plantings')
      .update(updatePlantingDto)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new NotFoundException(`Planting with ID ${id} not found`);
    }

    return data;
  }

  async remove(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { error } = await supabase
      .from('plantings')
      .delete()
      .eq('id', id);

    if (error) {
      throw new NotFoundException(`Planting with ID ${id} not found`);
    }

    return { message: 'Planting deleted successfully' };
  }
}
