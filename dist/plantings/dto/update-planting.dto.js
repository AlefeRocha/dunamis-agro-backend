"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePlantingDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_planting_dto_1 = require("./create-planting.dto");
class UpdatePlantingDto extends (0, mapped_types_1.PartialType)(create_planting_dto_1.CreatePlantingDto) {
}
exports.UpdatePlantingDto = UpdatePlantingDto;
//# sourceMappingURL=update-planting.dto.js.map