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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    async validateUser(cpf, password) {
        const user = await this.usersService.findByCpf(cpf);
        if (user && (await bcrypt.compare(password, user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }
    async login(cpf, password) {
        try {
            console.log('=== LOGIN ATTEMPT ===');
            console.log('CPF received:', cpf);
            console.log('Password received (length):', password?.length);
            const user = await this.usersService.findByCpf(cpf);
            if (!user) {
                console.log('❌ User not found for CPF:', cpf);
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            console.log('✅ User found:', { id: user.id, cpf: user.cpf, name: user.name });
            console.log('Password hash from DB:', user.password?.substring(0, 20) + '...');
            const isPasswordValid = await bcrypt.compare(password, user.password);
            console.log('Password comparison result:', isPasswordValid);
            if (!isPasswordValid) {
                console.log('❌ Password invalid for user:', cpf);
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            console.log('✅ Password valid, generating token...');
            const payload = { sub: user.id, cpf: user.cpf, role: user.role };
            const access_token = this.jwtService.sign(payload);
            console.log('✅ Token generated successfully');
            return {
                access_token,
                user: {
                    id: user.id,
                    cpf: user.cpf,
                    name: user.name,
                    role: user.role,
                },
            };
        }
        catch (error) {
            console.error('❌ Login error:', error.message);
            throw error;
        }
    }
    async register(registerDto) {
        const existingUser = await this.usersService.findByEmail(registerDto.email);
        if (existingUser) {
            throw new common_1.UnauthorizedException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(registerDto.password, 10);
        const user = await this.usersService.create({
            ...registerDto,
            password: hashedPassword,
        });
        const { password, ...result } = user;
        return result;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map