import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserId } from './jwt.stratégie';
import { CreateUserDto } from './dto/createuUserdto';
import { authUserDto } from './dto/authUserdto';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwtService: JwtService) {}
  async login({ authBody }: { authBody: authUserDto }) {
    const { email, password } = authBody;
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if(!user) {
      throw new Error("L'utilisateur n'existe pas");
    }
    
    const ispasswordValid = await this.comparePassword(password, user.password);
    if(!ispasswordValid) {
      throw new Error("Le mot de passe est incorrect");
    }

    return this.createPayload({userId: user.id});
  }

   async resgister({ authBody }: { authBody: CreateUserDto }) {
    const { email, name, password } = authBody;
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if(user) {
      throw new Error("un compte existe déjà a cette adresse mail");
    }

    const passwordHash = await this.hashPassword(password);
    
    const newUser = await this.prisma.user.create({
      data: {
        email,
        name,
        password: passwordHash,
      },
    });
    

    return this.createPayload({userId: newUser.id});
  }

  private async hashPassword(password: string) {
    const hash = await bcrypt.hash(password, 10);
    return hash;
  }

  private async comparePassword(password: string, hash: string) {
    const isPasswordValid = await bcrypt.compare(password, hash);
    return isPasswordValid;
  }

  // un payload est un objet qui contient des informations sur l'utilisateur qui se connecte
  private  createPayload({userId}: UserId) {
     const payload : UserId = { userId };
    return {
      access_token:  this.jwtService.sign(payload),
    };

  }
}
