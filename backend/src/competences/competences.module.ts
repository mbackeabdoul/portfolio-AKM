import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { Competence, CompetenceSchema } from './competence.schema'
import { CompetencesControleur } from './competences.controleur'
import { CompetencesService } from './competences.service'

@Module({
  imports: [MongooseModule.forFeature([{ name: Competence.name, schema: CompetenceSchema }])],
  controllers: [CompetencesControleur],
  providers: [CompetencesService],
  exports: [CompetencesService, MongooseModule],
})
export class CompetencesModule {}
