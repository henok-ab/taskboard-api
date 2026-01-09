import { AuthGuard } from '@nestjs/passport';

export class JwtAuthGuard extends AuthGuard('jwt') {
    
}
//no manual implementation needed as Passport's AuthGuard handles JWT validation