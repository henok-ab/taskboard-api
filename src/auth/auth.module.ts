import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';//this module helps with JWT functionalities
import { PassportModule } from '@nestjs/passport'; //this module helps with authentication strategies
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';// this strategy will validate JWT tokens

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }), //registering Passport with JWT as the default strategy meaning all authentication will use JWT unless specified otherwise, passport means authentication middleware
    JwtModule.register({
      secret: 'henok', // Replace with your own secret key
      signOptions: { expiresIn: '1h' }, // Token expiration time
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy], //registering JwtStrategy to be used in the module
  exports: [PassportModule, JwtModule], //exporting modules for use in other parts of the application
})
export class AuthModule {}
