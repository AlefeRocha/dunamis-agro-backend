import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private supabaseService: SupabaseService) {}

  async create(createUserDto: CreateUserDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('users')
      .insert([createUserDto])
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }

    return data;
  }

  async findAll() {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('users')
      .select('*');

    if (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }

    return data;
  }

  async findOne(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return data;
  }

  async findByEmail(email: string) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Failed to find user: ${error.message}`);
    }

    return data;
  }

  async findByCpf(cpf: string): Promise<any> {
    try {
      console.log('Finding user by CPF:', cpf);
      
      // First, let's check what users exist in the table
      const { data: allUsers, error: listError } = await this.supabaseService
        .getClient()
        .from('users')
        .select('id, cpf, name, role');

      console.log('All users in database:', allUsers);
      console.log('List error:', listError);

      const { data, error } = await this.supabaseService
        .getClient()
        .from('users')
        .select('id, cpf, name, role, password')
        .eq('cpf', cpf)
        .single();

      if (error) {
        console.error('Supabase error finding user by CPF:', error);
        console.log('Error code:', error.code);
        console.log('Error details:', error.details);
        throw new Error(`Failed to find user: ${error.message}`);
      }

      console.log('User found:', data ? 'Yes' : 'No');
      if (data) {
        console.log('User data (without password):', { id: data.id, cpf: data.cpf, name: data.name, role: data.role });
      }
      return data;
    } catch (error) {
      console.error('Error in findByCpf:', error);
      throw error;
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('users')
      .update(updateUserDto)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return data;
  }

  async remove(id: string) {
    const supabase = this.supabaseService.getClient();
    
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return { message: 'User deleted successfully' };
  }
}
