import { NotFoundException } from '@nestjs/common'
import { Model, isValidObjectId } from 'mongoose'
import { RevalidationService } from '../revalidation/revalidation.service'

// Les opérations communes aux projets, compétences et étapes du parcours
export abstract class ServiceCrud {
  constructor(
    protected readonly modele: Model<any>,
    protected readonly revalidation: RevalidationService,
    private readonly nomElement: string,
  ) {}

  lister() {
    return this.modele.find().sort({ ordre: 1, createdAt: 1 }).lean().exec()
  }

  async creer(donnees: object) {
    const elementCree = await this.modele.create(donnees)
    await this.revalidation.declencher()
    return elementCree
  }

  async modifier(identifiant: string, donnees: object) {
    this.verifierIdentifiant(identifiant)
    const elementModifie = await this.modele
      .findByIdAndUpdate(identifiant, { $set: donnees }, { new: true, runValidators: true })
      .lean()
      .exec()
    if (!elementModifie) throw new NotFoundException(`${this.nomElement} introuvable`)
    await this.revalidation.declencher()
    return elementModifie
  }

  async supprimer(identifiant: string) {
    this.verifierIdentifiant(identifiant)
    const elementSupprime = await this.modele.findByIdAndDelete(identifiant).lean().exec()
    if (!elementSupprime) throw new NotFoundException(`${this.nomElement} introuvable`)
    await this.revalidation.declencher()
    return { supprime: true }
  }

  protected verifierIdentifiant(identifiant: string) {
    if (!isValidObjectId(identifiant)) throw new NotFoundException(`${this.nomElement} introuvable`)
  }
}
