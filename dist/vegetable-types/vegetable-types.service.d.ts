import { SupabaseService } from '../supabase/supabase.service';
import { CreateVegetableTypeDto } from './dto/create-vegetable-type.dto';
import { UpdateVegetableTypeDto } from './dto/update-vegetable-type.dto';
export declare class VegetableTypesService {
    private supabaseService;
    constructor(supabaseService: SupabaseService);
    create(createVegetableTypeDto: CreateVegetableTypeDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, updateVegetableTypeDto: UpdateVegetableTypeDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
