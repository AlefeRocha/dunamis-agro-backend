"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const helmet_1 = require("helmet");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    app.use((req, res, next) => {
        console.log(`📥 ${req.method} ${req.url}`);
        console.log('Request body:', req.body);
        next();
    });
    app.use((0, helmet_1.default)());
    app.enableCors({
        origin: ['http://localhost:3000', 'http://localhost:5000', 'http://localhost:5173'],
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.setGlobalPrefix('api');
    const port = configService.get('PORT') || 3003;
    await app.listen(port, '0.0.0.0');
    console.log(`🚀 Dunamis Agro NestJS API running on port ${port}`);
    console.log(`📱 Environment: ${configService.get('NODE_ENV')}`);
    console.log(`🔗 Health check: http://localhost:${port}/api/health`);
    console.log('Supabase URL:', configService.get('SUPABASE_URL'));
    console.log('Supabase Key exists:', !!configService.get('SUPABASE_SERVICE_ROLE_KEY'));
}
bootstrap();
//# sourceMappingURL=main.js.map