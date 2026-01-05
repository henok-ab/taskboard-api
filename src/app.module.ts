import { Module } from '@nestjs/common';// Module decorator to define a NestJS module
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [AuthModule,TasksModule],// No external modules are imported into this root module
  controllers: [AppController],// Registers the AppController to handle incoming requests
  providers: [AppService],// Registers the AppService as a provider for dependency injection
})
export class AppModule {}  // Root module that ties together controllers and providers for the application