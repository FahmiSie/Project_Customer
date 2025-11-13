import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";

type Payload = { 
  id: number;
  email: string;
  role: string;
};

@Injectable() // ⬅️ WAJIB ada tanda '@' di sini!
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'tony',
    });
  }

  async validate(payload: Payload) {
    return { id: payload.id, email: payload.email, role: payload.role };
  }
}
