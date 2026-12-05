import {
  Controller,
  Post,
  Body,
} from '@nestjs/common';

import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  @Post('login')
  login(
    @Body('email') email: string,
    @Body('mot_de_passe') mot_de_passe: string,
  ) {
    return this.authService.login(email, mot_de_passe);
  }

    @Post('register')
  register(
    @Body('nom') nom: string,
    @Body('prenom') prenom: string,
    @Body('email') email: string,
    @Body('mot_de_passe') mot_de_passe: string,
  ) {
    return this.authService.register(
      nom,
      prenom,
      email,
      mot_de_passe,
    );
  }
}