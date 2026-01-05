import { Controller, Post,Body,UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')//auth route is prefixed to all routes in this controller
export class AuthController {
    constructor(private readonly authService: AuthService) {}

@Post('login')// /auth/ login route for updating user info
    login(@Body('email')  email: string) {
        const user = this.authService.validateUser(email);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        return { message: 'Login successful', user,token: 'Bearer fake-jwt-token' };
    }
}
