import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT ?? 4445;
  await app.listen(port);
    logger.log(`Backend démarré sur le port ${port}`);
  logger.log(`Application : ${process.env.NAME_APP ?? 'Unknown'}`);
}
bootstrap();

