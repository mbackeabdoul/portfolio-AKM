import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model, isValidObjectId } from 'mongoose'
import { CreerMessageDto } from './message.dto'
import { Message, MessageDocument } from './message.schema'

@Injectable()
export class MessagesService {
  constructor(@InjectModel(Message.name) private readonly messageModele: Model<MessageDocument>) {}

  async recevoir(donnees: CreerMessageDto) {
    if (donnees._gotcha) return { envoye: true } // c'est un robot : on fait semblant d'accepter
    await this.messageModele.create({ nom: donnees.nom, email: donnees.email, message: donnees.message })
    return { envoye: true }
  }

  lister() {
    return this.messageModele.find().sort({ createdAt: -1 }).limit(500).lean().exec()
  }

  async compterNonLus() {
    const nonLus = await this.messageModele.countDocuments({ lu: false }).exec()
    return { nonLus }
  }

  async marquerLu(identifiant: string, lu: boolean) {
    this.verifierIdentifiant(identifiant)
    const messageModifie = await this.messageModele.findByIdAndUpdate(identifiant, { lu }, { new: true }).lean().exec()
    if (!messageModifie) throw new NotFoundException('Message introuvable')
    return messageModifie
  }

  async supprimer(identifiant: string) {
    this.verifierIdentifiant(identifiant)
    const messageSupprime = await this.messageModele.findByIdAndDelete(identifiant).lean().exec()
    if (!messageSupprime) throw new NotFoundException('Message introuvable')
    return { supprime: true }
  }

  private verifierIdentifiant(identifiant: string) {
    if (!isValidObjectId(identifiant)) throw new NotFoundException('Message introuvable')
  }
}
