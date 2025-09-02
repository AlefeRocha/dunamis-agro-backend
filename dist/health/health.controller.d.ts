import { ConfigService } from '@nestjs/config';
export declare class HealthController {
    private configService;
    constructor(configService: ConfigService);
    getHealth(): {
        status: string;
        message: string;
        timestamp: string;
        environment: any;
    };
}
