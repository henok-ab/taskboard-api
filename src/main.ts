import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  // Create NestJS application using the root AppModule
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: 'http://localhost:5173', methods: 'GET,POST,PUT,DELETE,PATCH', credentials: true, });
    app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Listen on port from environment or default to 3000
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  // Log the full URL where the app is running
  console.log(`Application is running on: ${await app.getUrl()}`);
}

// Start the application
bootstrap();
