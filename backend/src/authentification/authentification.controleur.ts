import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import { AuthentificationService } from './authentification.service'
import { ConnexionDto } from './connexion.dto'
import { GardeJwt } from './jwt.garde'

@Controller('authentification')
export class AuthentificationControleur {
  constructor(private readonly authentificationService: AuthentificationService) {}

  // 5 tentatives par minute et par adresse IP, pour décourager les essais de mots de passe
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @HttpCode(HttpStatus.OK)
  @Post('connexion')
  connexion(@Body() identifiants: ConnexionDto) {
    return this.authentificationService.connecter(identifiants.email, identifiants.motDePasse)
  }

  @UseGuards(GardeJwt)
  @Get('moi')
  moi() {
    return { administrateur: true }
  }
}
