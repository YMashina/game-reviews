import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
        instrument: ObserveInstrument,
    });
    app.setGlobalPrefix('api');
    await app.listen(3001);
}
await bootstrap();
//# sourceMappingURL=main.js.map