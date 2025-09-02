import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateBedDto } from './dto/create-bed.dto';
import { UpdateBedDto } from './dto/update-bed.dto';

@Injectable()
export class BedsService {
  constructor(private supabaseService: SupabaseService) {}

  async create(createBedDto: CreateBedDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('beds')
      .insert([createBedDto])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create bed: ${error.message}`);
    }

    return data;
  }

  async findAll() {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('beds')
      .select('*');

    if (error) {
      throw new Error(`Failed to fetch beds: ${error.message}`);
    }

    return data;
  }

  async findOne(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('beds')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new NotFoundException(`Bed with ID ${id} not found`);
    }

    return data;
  }

  async update(id: string, updateBedDto: UpdateBedDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('beds')
      .update(updateBedDto)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new NotFoundException(`Bed with ID ${id} not found`);
    }

    return data;
  }

  async remove(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { error } = await supabase
      .from('beds')
      .delete()
      .eq('id', id);

    if (error) {
      throw new NotFoundException(`Bed with ID ${id} not found`);
    }

    return { message: 'Bed deleted successfully' };
  }
}
