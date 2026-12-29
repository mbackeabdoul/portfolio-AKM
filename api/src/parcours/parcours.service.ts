import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { ServiceCrud } from '../commun/service-crud'
import { RevalidationService } from '../revalidation/revalidation.service'
import { Etape, EtapeDocument } from './etape.schema'

@Injectable()
export class ParcoursService extends ServiceCrud {
  constructor(
    @InjectModel(Etape.name) etapeModele: Model<EtapeDocument>,
    revalidation: RevalidationService,
  ) {
    super(etapeModele, revalidation, 'Étape')
  }
}
