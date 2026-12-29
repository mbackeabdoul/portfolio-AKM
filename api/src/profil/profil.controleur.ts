import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common'
import { GardeJwt } from '../authentification/jwt.garde'
import { ModifierProfilDto } from './profil.dto'
import { ProfilService } from './profil.service'

@Controller('profil')
export class ProfilControleur {
  constructor(private readonly profilService: ProfilService) {}

  @Get()
  lire() {
    return this.profilService.lire()
  }

  @UseGuards(GardeJwt)
  @Put()
  enregistrer(@Body() donnees: ModifierProfilDto) {
    return this.profilService.enregistrer(donnees)
  }
}
