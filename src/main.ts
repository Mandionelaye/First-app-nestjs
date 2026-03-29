import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: '*',
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // enleve les champs qui ne sont pas dans le dto (modele de donnée)
    transform: true // transforme les types des champs en fonction du dto
  }));
  await app.listen(process.env.PORT ?? 8000);
}
bootstrap();
