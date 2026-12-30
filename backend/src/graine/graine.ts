import { NestFactory } from '@nestjs/core'
import { getModelToken } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { AppModule } from '../app.module'
import { Competence } from '../competences/competence.schema'
import { Etape } from '../parcours/etape.schema'
import { Profil } from '../profil/profil.schema'
import { Projet } from '../projets/projet.schema'
import donneesInitiales from './donnees-initiales.json'

// Remplit la base avec le contenu de départ (uniquement les collections vides).
// npm run graine                      : ne touche pas à ce qui existe déjà
// npm run graine -- --reinitialiser   : efface tout puis remet le contenu de départ
async function remplir() {
  const application = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] })
  try {
    const reinitialiser = process.argv.includes('--reinitialiser')

    const collections: [string, Model<any>, any[]][] = [
      ['profil', application.get(getModelToken(Profil.name)), [donneesInitiales.profil]],
      ['projets', application.get(getModelToken(Projet.name)), donneesInitiales.projets.map((projet, rang) => ({ ...projet, ordre: rang + 1 }))],
      ['compétences', application.get(getModelToken(Competence.name)), donneesInitiales.competences.map((competence, rang) => ({ ...competence, ordre: rang + 1 }))],
      ['parcours', application.get(getModelToken(Etape.name)), donneesInitiales.parcours.map((etape, rang) => ({ ...etape, ordre: rang + 1 }))],
    ]

    for (const [nom, modele, documents] of collections) {
      if (reinitialiser) await modele.deleteMany({})
      if ((await modele.countDocuments()) > 0) {
        console.log(`- ${nom} : déjà rempli, on n'y touche pas`)
        continue
      }
      await modele.insertMany(documents)
      console.log(`- ${nom} : ${documents.length} élément(s) ajouté(s)`)
    }
  } finally {
    await application.close()
  }
}

remplir()
