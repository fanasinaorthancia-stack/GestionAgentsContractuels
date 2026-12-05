import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // Diagnostic temporaire (n'affiche pas le mot de passe)
  console.log(
    'DB config:',
    process.env.DB_HOST,
    process.env.DB_PORT,
    process.env.DB_NAME,
  );

  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  });

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();