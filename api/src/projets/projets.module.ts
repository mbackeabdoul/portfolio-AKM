import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { Projet, ProjetSchema } from './projet.schema'
import { ProjetsControleur } from './projets.controleur'
import { ProjetsService } from './projets.service'

@Module({
  imports: [MongooseModule.forFeature([{ name: Projet.name, schema: ProjetSchema }])],
  controllers: [ProjetsControleur],
  providers: [ProjetsService],
  exports: [ProjetsService, MongooseModule],
})
export class ProjetsModule {}
