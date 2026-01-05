import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller() // Marks this class as a controller that can handle incoming HTTP requests
export class AppController {
  constructor(private readonly appService: AppService) {}  // Injects the AppService to use its methods

  @Get()
  getHello(): string {  // Defines a GET endpoint that returns a string
    return this.appService.getHello();
  }
}
