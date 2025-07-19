import { AppModule } from '@module/app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  StorageDriver,
  initializeTransactionalContext,
} from 'typeorm-transactional';

import { setupApp, setupSwagger } from '@config/app.config';

async function bootstrap() {
  initializeTransactionalContext({ storageDriver: StorageDriver.AUTO });
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  app.enableCors(configService.get('frontend.url'));
  setupApp(app);
  setupSwagger(app);

  const PORT = configService.get('server.port');

  await app.listen(PORT);
  Logger.log(`Server is running on port ${PORT}`);
}

bootstrap();
