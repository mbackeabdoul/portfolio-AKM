import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { NestExpressApplication } from '@nestjs/platform-express'
import helmet from 'helmet'
import { AppModule } from './app.module'
import { FiltreValidationMongoose } from './commun/filtre-mongoose'

async function demarrer() {
  const application = await NestFactory.create<NestExpressApplication>(AppModule)
  application.use(helmet())
  // L'API est derrière le site Next.js : on fait confiance à l'adresse IP qu'il transmet
  application.set('trust proxy', 1)
  application.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  application.useGlobalFilters(new FiltreValidationMongoose())
  application.enableShutdownHooks()
  const port = process.env.PORT ?? 3001
  await application.listen(port)
  console.log(`API du portfolio démarrée sur http://localhost:${port}`)
}

demarrer()
