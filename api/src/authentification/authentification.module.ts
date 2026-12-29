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
      useFactory: (configuration: ConfigService) => ({
        secret: configuration.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '7d' },
      }),
    }),
  ],
  controllers: [AuthentificationControleur],
  providers: [AuthentificationService, GardeJwt],
  exports: [JwtModule, GardeJwt],
})
export class AuthentificationModule {}
