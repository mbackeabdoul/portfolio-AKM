import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { MongooseModule } from '@nestjs/mongoose'
import { APP_GUARD } from '@nestjs/core'
import { ThrottlerModule } from '@nestjs/throttler'
import { GardeBff } from './commun/garde-bff'
import { GardeDebit } from './commun/garde-debit'
import { SanteControleur } from './commun/sante.controleur'
import { AuthentificationModule } from './authentification/authentification.module'
import { RevalidationModule } from './revalidation/revalidation.module'
import { ProfilModule } from './profil/profil.module'
import { ProjetsModule } from './projets/projets.module'
import { CompetencesModule } from './competences/competences.module'
import { ParcoursModule } from './parcours/parcours.module'
import { MessagesModule } from './messages/messages.module'
import { TeleversementModule } from './televersement/televersement.module'
import { ContenuModule } from './contenu/contenu.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configuration: ConfigService) => ({ uri: configuration.getOrThrow<string>('MONGODB_URI') }),
    }),
    // Limite générale : 120 requêtes par minute et par adresse IP
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    AuthentificationModule,
    RevalidationModule,
    ProfilModule,
    ProjetsModule,
    CompetencesModule,
    ParcoursModule,
    MessagesModule,
    TeleversementModule,
    ContenuModule,
  ],
  controllers: [SanteControleur],
  providers: [
    { provide: APP_GUARD, useClass: GardeBff },
    { provide: APP_GUARD, useClass: GardeDebit },
  ],
})
export class AppModule {}
