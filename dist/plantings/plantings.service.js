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
exports.PlantingsService = void 0;
const common_1 = require("@nestjs/common");
const supabase_service_1 = require("../supabase/supabase.service");
let PlantingsService = class PlantingsService {
    constructor(supabaseService) {
        this.supabaseService = supabaseService;
    }
    async create(createPlantingDto) {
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
    async findOne(id) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase
            .from('plantings')
            .select('*')
            .eq('id', id)
            .single();
        if (error) {
            throw new common_1.NotFoundException(`Planting with ID ${id} not found`);
        }
        return data;
    }
    async update(id, updatePlantingDto) {
        const supabase = this.supabaseService.getClient();
        const { data, error } = await supabase
            .from('plantings')
            .update(updatePlantingDto)
            .eq('id', id)
            .select()
            .single();
        if (error) {
            throw new common_1.NotFoundException(`Planting with ID ${id} not found`);
        }
        return data;
    }
    async remove(id) {
        const supabase = this.supabaseService.getClient();
        const { error } = await supabase
            .from('plantings')
            .delete()
            .eq('id', id);
        if (error) {
            throw new common_1.NotFoundException(`Planting with ID ${id} not found`);
        }
        return { message: 'Planting deleted successfully' };
    }
};
exports.PlantingsService = PlantingsService;
exports.PlantingsService = PlantingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [supabase_service_1.SupabaseService])
], PlantingsService);
//# sourceMappingURL=plantings.service.js.map