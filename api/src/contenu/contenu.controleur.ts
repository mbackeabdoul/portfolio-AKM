import { Controller, Get } from '@nestjs/common'
import { CompetencesService } from '../competences/competences.service'
import { ParcoursService } from '../parcours/parcours.service'
import { ProfilService } from '../profil/profil.service'
import { ProjetsService } from '../projets/projets.service'

// Tout le contenu du site en une seule requête : le site Next.js n'appelle que celle-ci
@Controller('contenu')
export class ContenuControleur {
  constructor(
    private readonly profilService: ProfilService,
    private readonly projetsService: ProjetsService,
    private readonly competencesService: CompetencesService,
    private readonly parcoursService: ParcoursService,
  ) {}

  @Get()
  async lireTout() {
    const [profil, projets, competences, parcours] = await Promise.all([
      this.profilService.lire(),
      this.projetsService.listerPublies(),
      this.competencesService.lister(),
      this.parcoursService.lister(),
    ])
    return { profil, projets, competences, parcours }
  }
}
