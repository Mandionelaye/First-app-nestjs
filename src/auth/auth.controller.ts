import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RequestWithUser } from './jwt.stratégie';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from './dto/createuUserdto';
import { authUserDto } from './dto/authUserdto';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly userService: UserService) {}
  // location: http://localhost:3000/auth/login
  @Post('login')
  async login(@Body() authBody: authUserDto) {
    return this.authService.login({ authBody });
  }

  // location: http://localhost:3000/auth/register
  @Post('register')
  async register(@Body() authBody: CreateUserDto) {
    return this.authService.resgister({ authBody });
  }

  // location: http://localhost:3000/auth/
  @UseGuards(JwtAuthGuard)
  @Get('')
  async authenticate(@Request() req : RequestWithUser) {
    return await this.userService.getUser({ userId: req.user.userId });
  }
}
