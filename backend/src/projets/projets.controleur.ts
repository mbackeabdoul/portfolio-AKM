import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { GardeJwt } from '../authentification/jwt.garde'
import { CreerProjetDto, ModifierProjetDto } from './projet.dto'
import { ProjetsService } from './projets.service'

@Controller('projets')
export class ProjetsControleur {
  constructor(private readonly projetsService: ProjetsService) {}

  @Get()
  listerPublies() {
    return this.projetsService.listerPublies()
  }

  @UseGuards(GardeJwt)
  @Get('administration')
  listerTous() {
    return this.projetsService.lister()
  }

  @UseGuards(GardeJwt)
  @Post()
  creer(@Body() donnees: CreerProjetDto) {
    return this.projetsService.creer(donnees)
  }

  @UseGuards(GardeJwt)
  @Patch(':id')
  modifier(@Param('id') identifiant: string, @Body() donnees: ModifierProjetDto) {
    return this.projetsService.modifier(identifiant, donnees)
  }

  @UseGuards(GardeJwt)
  @Delete(':id')
  supprimer(@Param('id') identifiant: string) {
    return this.projetsService.supprimer(identifiant)
  }
}
