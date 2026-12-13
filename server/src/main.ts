import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { SocketIoAdaptor } from './socket/socker-io.adapter';
import { useContainer } from 'class-validator';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  // Traefik is the only reverse-proxy hop; use its X-Forwarded-For for req.ip
  // (throttler, logging). Keep hop count at 1 so client-spoofed headers are ignored.
  app.set('trust proxy', 1);
  app.useGlobalPipes(new I18nValidationPipe({ whitelist: true }));
  app.useGlobalFilters(
    new I18nValidationExceptionFilter({ detailedErrors: false }),
  );
  app.enableCors({
    origin: true,
    credentials: true,
  });

  const adapter = new SocketIoAdaptor(app);
  app.useWebSocketAdapter(adapter);

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  await app.listen(3000);
}
bootstrap();
