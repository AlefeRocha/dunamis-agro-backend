"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../supabase/supabase.service");
let UsersService = class UsersService {
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async create(createUserDto) {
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
    async findOne(id) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();
        if (error) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return data;
    }
    async findByEmail(email) {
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
    async findByCpf(cpf) {
        try {
            console.log('Finding user by CPF:', cpf);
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
        }
        catch (error) {
            console.error('Error in findByCpf:', error);
            throw error;
        }
    }
    async update(id, updateUserDto) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase
            .from('users')
            .update(updateUserDto)
            .eq('id', id)
            .select()
            .single();
        if (error) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return data;
    }
    async remove(id) {
        const supabase = this.supabaseService.getClient();
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id);
        if (error) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return { message: 'User deleted successfully' };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], UsersService);
//# sourceMappingURL=users.service.js.map