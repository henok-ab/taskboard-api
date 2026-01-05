import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TasksModule } from './tasks/tasks.module';

async function bootstrap() {//bootstrap function to initialize the application
  const app = await NestFactory.create(TasksModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();// Starts the NestJS application by creating an instance of the TasksModule and listening on the specified port (default is 3000)