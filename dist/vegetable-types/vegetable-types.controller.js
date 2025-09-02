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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VegetableTypesController = void 0;
const common_1 = require("@nestjs/common");
const vegetable_types_service_1 = require("./vegetable-types.service");
const create_vegetable_type_dto_1 = require("./dto/create-vegetable-type.dto");
const update_vegetable_type_dto_1 = require("./dto/update-vegetable-type.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let VegetableTypesController = class VegetableTypesController {
    constructor(vegetableTypesService) {
        this.vegetableTypesService = vegetableTypesService;
    }
    create(createVegetableTypeDto) {
        return this.vegetableTypesService.create(createVegetableTypeDto);
    }
    findAll() {
        return this.vegetableTypesService.findAll();
    }
    findOne(id) {
        return this.vegetableTypesService.findOne(id);
    }
    update(id, updateVegetableTypeDto) {
        return this.vegetableTypesService.update(id, updateVegetableTypeDto);
    }
    remove(id) {
        return this.vegetableTypesService.remove(id);
    }
};
exports.VegetableTypesController = VegetableTypesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_vegetable_type_dto_1.CreateVegetableTypeDto]),
    __metadata("design:returntype", void 0)
], VegetableTypesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VegetableTypesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VegetableTypesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_vegetable_type_dto_1.UpdateVegetableTypeDto]),
    __metadata("design:returntype", void 0)
], VegetableTypesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VegetableTypesController.prototype, "remove", null);
exports.VegetableTypesController = VegetableTypesController = __decorate([
    (0, common_1.Controller)('vegetable-types'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [vegetable_types_service_1.VegetableTypesService])
], VegetableTypesController);
//# sourceMappingURL=vegetable-types.controller.js.map