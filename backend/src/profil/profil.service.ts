import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { RevalidationService } from '../revalidation/revalidation.service'
import { ModifierProfilDto } from './profil.dto'
import { Profil, ProfilDocument } from './profil.schema'

@Injectable()
export class ProfilService {
  constructor(
    @InjectModel(Profil.name) private readonly profilModele: Model<ProfilDocument>,
    private readonly revalidation: RevalidationService,
  ) {}

  async lire() {
    return (await this.profilModele.findOne().lean().exec()) ?? {}
  }

  async enregistrer(donnees: ModifierProfilDto) {
    // upsert : crée le profil la première fois, le met à jour ensuite
    const profilEnregistre = await this.profilModele
      .findOneAndUpdate({}, { $set: donnees }, { new: true, upsert: true, setDefaultsOnInsert: true, runValidators: true })
      .lean()
      .exec()
    await this.revalidation.declencher()
    return profilEnregistre
  }
}
