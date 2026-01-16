import { AuthGuard } from '@nestjs/passport'; //passport is a framework for authentication strategies contian jwt, oauth,session-based auth etc.

export class JwtAuthGuard extends AuthGuard('jwt') {
    
}
