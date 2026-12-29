import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ProfilControleur } from './profil.controleur'
import { Profil, ProfilSchema } from './profil.schema'
import { ProfilService } from './profil.service'

@Module({
  imports: [MongooseModule.forFeature([{ name: Profil.name, schema: ProfilSchema }])],
  controllers: [ProfilControleur],
  providers: [ProfilService],
  exports: [ProfilService, MongooseModule],
})
export class ProfilModule {}
