import { Controller, Post,Body,UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')//auth route is prefixed to all routes in this controller
export class AuthController {
    constructor(private readonly authService: AuthService) {}

@Post('login')// /auth/ login route for updating user info
    login(@Body('email')  email: string) {
        console.log('Login attempt for email:', email);
        return this.authService.login(email);
    }
}
/* remember to:
Next step (no rushing)

Two paths again:

A️⃣ Replace fake auth with real JWT

Passport

JwtStrategy

Guards stay the same

B️⃣ Add Postgres + real User table

Prisma

Persist users

Same auth flow

*/