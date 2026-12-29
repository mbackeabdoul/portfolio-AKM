import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { ServiceCrud } from '../commun/service-crud'
import { RevalidationService } from '../revalidation/revalidation.service'
import { Projet, ProjetDocument } from './projet.schema'

@Injectable()
export class ProjetsService extends ServiceCrud {
  constructor(
    @InjectModel(Projet.name) projetModele: Model<ProjetDocument>,
    revalidation: RevalidationService,
  ) {
    super(projetModele, revalidation, 'Projet')
  }

  // Les visiteurs ne voient que les projets publiés
  listerPublies() {
    return this.modele.find({ publie: true }).sort({ ordre: 1, createdAt: 1 }).lean().exec()
  }
}
