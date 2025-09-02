import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateVegetableTypeDto } from './dto/create-vegetable-type.dto';
import { UpdateVegetableTypeDto } from './dto/update-vegetable-type.dto';

@Injectable()
export class VegetableTypesService {
  constructor(private supabaseService: SupabaseService) {}

  async create(createVegetableTypeDto: CreateVegetableTypeDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('vegetable_types')
      .insert([createVegetableTypeDto])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create vegetable type: ${error.message}`);
    }

    return data;
  }

  async findAll() {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('vegetable_types')
      .select('*');

    if (error) {
      throw new Error(`Failed to fetch vegetable types: ${error.message}`);
    }

    return data;
  }

  async findOne(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('vegetable_types')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new NotFoundException(`Vegetable type with ID ${id} not found`);
    }

    return data;
  }

  async update(id: string, updateVegetableTypeDto: UpdateVegetableTypeDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('vegetable_types')
      .update(updateVegetableTypeDto)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new NotFoundException(`Vegetable type with ID ${id} not found`);
    }

    return data;
  }

  async remove(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { error } = await supabase
      .from('vegetable_types')
      .delete()
      .eq('id', id);

    if (error) {
      throw new NotFoundException(`Vegetable type with ID ${id} not found`);
    }

    return { message: 'Vegetable type deleted successfully' };
  }
}
