import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prismaService: PrismaService,// to generate prisma client instance npx prisma generate
  ) {}

  // LOGIN WITH EMAIL + PASSWORD
  async login(email: string, password: string) {
    const user = await this.prismaService.user.findUnique({
       where: { email },
         select: {
    id: true,
    email: true,
    name: true,
    password: true,  // 🔑 make sure to include password
  },
    });

    if (!user||!user.password) {
      throw new UnauthorizedException('Invalid email or password');
    }
    
    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = { email: user.email, sub: user.id };

    return {
      access_token: this.jwtService.sign(payload),
      user: { id: user.id, email: user.email, name: user.name },
    };
  }

  // REGISTER NEW USER
  async register( email: string, name: string, password: string ) {
    const existing = await this.prismaService.user.findUnique({ where: { email } });
    if (existing) {
      throw new BadRequestException('Email already in use');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prismaService.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
      },
    });

    const token = this.jwtService.sign({ sub: user.id, email: user.email });

    return { access_token: token, user: { id: user.id, email: user.email, name: user.name } };
  }
}
