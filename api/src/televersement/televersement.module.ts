import { Module } from '@nestjs/common'
import { TeleversementControleur } from './televersement.controleur'
import { TeleversementService } from './televersement.service'

@Module({ controllers: [TeleversementControleur], providers: [TeleversementService] })
export class TeleversementModule {}
