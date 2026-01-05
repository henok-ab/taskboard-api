import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';//import observable for async operations that return observables, like database calls

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {  //promise and observable are for async operations
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];
    if (!authHeader) {
      return false;
    }
    if (authHeader.startsWith('Bearer fake-jwt-token-')) { //example curl request: curl -H "Authorization: Bearer fake-jwt-token" http://localhost:3000/tasks
      request.user = { id: 1, email: 'test@test.com', name : 'Test User' }; //attach user info to request
      return true;
    }

    return false;
  }
}
