import { SupabaseService } from '../supabase/supabase.service';
import { CreateBedDto } from './dto/create-bed.dto';
import { UpdateBedDto } from './dto/update-bed.dto';
export declare class BedsService {
    private supabaseService;
    constructor(supabaseService: SupabaseService);
    create(createBedDto: CreateBedDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, updateBedDto: UpdateBedDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
