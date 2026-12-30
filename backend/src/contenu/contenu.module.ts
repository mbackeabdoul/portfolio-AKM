import { Module } from '@nestjs/common'
import { CompetencesModule } from '../competences/competences.module'
import { ParcoursModule } from '../parcours/parcours.module'
import { ProfilModule } from '../profil/profil.module'
import { ProjetsModule } from '../projets/projets.module'
import { ContenuControleur } from './contenu.controleur'

@Module({
  imports: [ProfilModule, ProjetsModule, CompetencesModule, ParcoursModule],
  controllers: [ContenuControleur],
})
export class ContenuModule {}
