import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { GardeJwt } from '../authentification/jwt.garde'
import { CreerEtapeDto, ModifierEtapeDto } from './etape.dto'
import { ParcoursService } from './parcours.service'

@Controller('parcours')
export class ParcoursControleur {
  constructor(private readonly parcoursService: ParcoursService) {}

  @Get()
  lister() {
    return this.parcoursService.lister()
  }

  @UseGuards(GardeJwt)
  @Get('administration')
  listerPourAdministration() {
    return this.parcoursService.lister()
  }

  @UseGuards(GardeJwt)
  @Post()
  creer(@Body() donnees: CreerEtapeDto) {
    return this.parcoursService.creer(donnees)
  }

  @UseGuards(GardeJwt)
  @Patch(':id')
  modifier(@Param('id') identifiant: string, @Body() donnees: ModifierEtapeDto) {
    return this.parcoursService.modifier(identifiant, donnees)
  }

  @UseGuards(GardeJwt)
  @Delete(':id')
  supprimer(@Param('id') identifiant: string) {
    return this.parcoursService.supprimer(identifiant)
  }
}
