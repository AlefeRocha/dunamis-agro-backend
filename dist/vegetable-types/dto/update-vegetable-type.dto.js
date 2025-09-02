"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVegetableTypeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_vegetable_type_dto_1 = require("./create-vegetable-type.dto");
class UpdateVegetableTypeDto extends (0, mapped_types_1.PartialType)(create_vegetable_type_dto_1.CreateVegetableTypeDto) {
}
exports.UpdateVegetableTypeDto = UpdateVegetableTypeDto;
//# sourceMappingURL=update-vegetable-type.dto.js.map