import { VegetableTypesService } from './vegetable-types.service';
import { CreateVegetableTypeDto } from './dto/create-vegetable-type.dto';
import { UpdateVegetableTypeDto } from './dto/update-vegetable-type.dto';
export declare class VegetableTypesController {
    private readonly vegetableTypesService;
    constructor(vegetableTypesService: VegetableTypesService);
    create(createVegetableTypeDto: CreateVegetableTypeDto): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, updateVegetableTypeDto: UpdateVegetableTypeDto): Promise<any>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
