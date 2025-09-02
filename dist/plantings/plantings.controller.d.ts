import { PlantingsService } from './plantings.service';
import { CreatePlantingDto } from './dto/create-planting.dto';
import { UpdatePlantingDto } from './dto/update-planting.dto';
export declare class PlantingsController {
    private readonly plantingsService;
    constructor(plantingsService: PlantingsService);
    create(createPlantingDto: CreatePlantingDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, updatePlantingDto: UpdatePlantingDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
