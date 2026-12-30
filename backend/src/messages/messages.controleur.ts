import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import { GardeJwt } from '../authentification/jwt.garde'
import { CreerMessageDto, MarquerLuDto } from './message.dto'
import { MessagesService } from './messages.service'

@Controller('messages')
export class MessagesControleur {
  constructor(private readonly messagesService: MessagesService) {}

  // Public (formulaire de contact) : 5 messages par minute et par adresse IP au maximum
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post()
  recevoir(@Body() donnees: CreerMessageDto) {
    return this.messagesService.recevoir(donnees)
  }

  @UseGuards(GardeJwt)
  @Get('compteur')
  compterNonLus() {
    return this.messagesService.compterNonLus()
  }

  @UseGuards(GardeJwt)
  @Get()
  lister() {
    return this.messagesService.lister()
  }

  @UseGuards(GardeJwt)
  @Patch(':id')
  marquerLu(@Param('id') identifiant: string, @Body() donnees: MarquerLuDto) {
    return this.messagesService.marquerLu(identifiant, donnees.lu)
  }

  @UseGuards(GardeJwt)
  @Delete(':id')
  supprimer(@Param('id') identifiant: string) {
    return this.messagesService.supprimer(identifiant)
  }
}
