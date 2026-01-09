import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport"; //importing PassportStrategy to create a custom strategy and nestjs integration
import { ExtractJwt, Strategy } from "passport-jwt"; //importing JWT strategy and extractor from passport-jwt

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) { //Strategy is the base class for JWT strategy from passport-jwt
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), //extract JWT from Bearer token in Authorization header
            ignoreExpiration: false,
            secretOrKey: 'henok', // Use the same secret key as in JwtModule
        });
    }

    async validate(payload: any) {
        //this method is called when a valid JWT is found and returns the user info to be attached to request object
          return {
    id: payload.sub,     // ✅ matches controller usage
    email: payload.email,
  };

    }
}