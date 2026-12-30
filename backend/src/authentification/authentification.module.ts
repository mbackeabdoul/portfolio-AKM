import { Global, Module } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtModule } from '@nestjs/jwt'
import { AuthentificationControleur } from './authentification.controleur'
import { AuthentificationService } from './authentification.service'
import { GardeJwt } from './jwt.garde'

// Global : les autres modules peuvent utiliser GardeJwt sans rien importer
@Global()
@Module({
  imports: [
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configuration: ConfigService) => {
        const secret = configuration.getOrThrow<string>('JWT_SECRET').trim()
        if (secret === 'remplacez-moi' || secret.length < 32) {
          throw new Error('JWT_SECRET invalide : fournir une chaîne aléatoire d’au moins 32 caractères')
        }
        return {
          secret,
          signOptions: { expiresIn: '7d', algorithm: 'HS256' },
        }
      },
    }),
  ],
  controllers: [AuthentificationControleur],
  providers: [AuthentificationService, GardeJwt],
  exports: [JwtModule, GardeJwt],
})
export class AuthentificationModule {}
