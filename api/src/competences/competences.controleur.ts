import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { GardeJwt } from '../authentification/jwt.garde'
import { CreerCompetenceDto, ModifierCompetenceDto } from './competence.dto'
import { CompetencesService } from './competences.service'

@Controller('competences')
export class CompetencesControleur {
  constructor(private readonly competencesService: CompetencesService) {}

  @Get()
  lister() {
    return this.competencesService.lister()
  }

  @UseGuards(GardeJwt)
  @Get('administration')
  listerPourAdministration() {
    return this.competencesService.lister()
  }

  @UseGuards(GardeJwt)
  @Post()
  creer(@Body() donnees: CreerCompetenceDto) {
    return this.competencesService.creer(donnees)
  }

  @UseGuards(GardeJwt)
  @Patch(':id')
  modifier(@Param('id') identifiant: string, @Body() donnees: ModifierCompetenceDto) {
    return this.competencesService.modifier(identifiant, donnees)
  }

  @UseGuards(GardeJwt)
  @Delete(':id')
  supprimer(@Param('id') identifiant: string) {
    return this.competencesService.supprimer(identifiant)
  }
}
