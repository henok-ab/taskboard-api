import { Controller, Post,Body, Req, UseGuards, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RegisterDto } from './dto/register.dto';


@Controller('auth')//auth route is prefixed to all routes in this controller
export class AuthController {
    constructor(private readonly authService: AuthService
           
    ) {}

@Post('login')// /auth/ login route for updating user info
    login(@Body('email')  email: string,@Body('password') password: string) {
        console.log('Login attempt for email:', email);
        return this.authService.login(email, password); // Temporarily passing a dummy password
    }
@Post('register')
register(@Body() dto: RegisterDto) {
  return this.authService.register(dto.email, dto.name, dto.password);
}


@UseGuards(JwtAuthGuard)
  @Get('validate')
  validate(@Req() req) {
    return req.user; // comes from JwtStrategy.validate()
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