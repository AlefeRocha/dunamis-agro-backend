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
exports.BedsService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../supabase/supabase.service");
let BedsService = class BedsService {
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async create(createBedDto) {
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
    async findOne(id) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase
            .from('beds')
            .select('*')
            .eq('id', id)
            .single();
        if (error) {
            throw new common_1.NotFoundException(`Bed with ID ${id} not found`);
        }
        return data;
    }
    async update(id, updateBedDto) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase
            .from('beds')
            .update(updateBedDto)
            .eq('id', id)
            .select()
            .single();
        if (error) {
            throw new common_1.NotFoundException(`Bed with ID ${id} not found`);
        }
        return data;
    }
    async remove(id) {
        const supabase = this.supabaseService.getClient();
        const { error } = await supabase
            .from('beds')
            .delete()
            .eq('id', id);
        if (error) {
            throw new common_1.NotFoundException(`Bed with ID ${id} not found`);
        }
        return { message: 'Bed deleted successfully' };
    }
};
exports.BedsService = BedsService;
exports.BedsService = BedsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], BedsService);
//# sourceMappingURL=beds.service.js.map