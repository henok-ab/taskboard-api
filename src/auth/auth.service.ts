import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';//importing JwtService to handle JWT operations
import { PrismaService } from '../prisma/prisma.service';//importing PrismaService to interact with the database

@Injectable()
export class AuthService {

    constructor(
        private readonly jwtService: JwtService,
        private readonly prismaService: PrismaService,
    ) {}//injecting JwtService instance

    
    async login(email: string) {
      const user = await this.prismaService.user.findUnique({ where: { email } });
      
      if (!user) { throw new Error('User not found'); }

        const payload = { email: user.email, sub: user.id };
    
    
        return {
      access_token: this.jwtService.sign(payload), 
     user: { id: user.id, email: user.email, name: user.name }
    };
    }
    }