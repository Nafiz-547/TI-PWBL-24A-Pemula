import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/index.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // buat prefix "api"
  app.setGlobalPrefix('api');

  // izinkan akses cross-origin (CORS)
  app.enableCors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();

// const app = await NestFactory.create(AppModule);
// // buat prefix "api"
// app.setGlobalPrefix('api');
// app.enableShutdownHooks();
// // izinkan akses cross-origin (CORS)
// app.enableCors({
//   origin: '*',
//   methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
// });
// await app.listen(process.env.PORT ?? 3001);
