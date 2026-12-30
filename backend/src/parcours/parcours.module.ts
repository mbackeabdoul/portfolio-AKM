import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { Etape, EtapeSchema } from './etape.schema'
import { ParcoursControleur } from './parcours.controleur'
import { ParcoursService } from './parcours.service'

@Module({
  imports: [MongooseModule.forFeature([{ name: Etape.name, schema: EtapeSchema }])],
  controllers: [ParcoursControleur],
  providers: [ParcoursService],
  exports: [ParcoursService, MongooseModule],
})
export class ParcoursModule {}
