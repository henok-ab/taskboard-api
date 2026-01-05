import { Injectable } from '@nestjs/common';

@Injectable()  // Decorator that marks this class as a provider that can be injected as a dependency
export class AppService {
  getHello(): string {  //this syntax indicates that the method returns a string
    return 'Hello World!';
  }
}
