import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { ServiceCrud } from '../commun/service-crud'
import { RevalidationService } from '../revalidation/revalidation.service'
import { Competence, CompetenceDocument } from './competence.schema'

@Injectable()
export class CompetencesService extends ServiceCrud {
  constructor(
    @InjectModel(Competence.name) competenceModele: Model<CompetenceDocument>,
    revalidation: RevalidationService,
  ) {
    super(competenceModele, revalidation, 'Compétence')
  }
}
