import { Injectable, Logger, OnModuleInit, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { compare } from 'bcryptjs'

@Injectable()
export class AuthentificationService implements OnModuleInit {
  private readonly journal = new Logger(AuthentificationService.name)

  constructor(
    private readonly configuration: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  onModuleInit() {
    const email = this.configuration.get<string>('ADMIN_EMAIL')?.trim()
    const empreinte = this.configuration.get<string>('ADMIN_MOT_DE_PASSE_HASH')?.trim()
    if (!email || !empreinte) {
      this.journal.warn('ADMIN_EMAIL ou ADMIN_MOT_DE_PASSE_HASH non configuré : la connexion admin sera désactivée.')
    } else if (!/^\$2[aby]\$\d{2}\$/.test(empreinte)) {
      this.journal.warn('ADMIN_MOT_DE_PASSE_HASH ne ressemble pas à une empreinte bcrypt valide (vérifiez l’absence d’apostrophes autour).')
    }
  }

  async connecter(email: string, motDePasse: string) {
    const emailAdministrateur = this.configuration.get<string>('ADMIN_EMAIL')?.trim()
    const empreinteAdministrateur = this.configuration.get<string>('ADMIN_MOT_DE_PASSE_HASH')?.trim()
    if (!emailAdministrateur || !empreinteAdministrateur) {
      throw new ServiceUnavailableException('Compte administrateur non configuré sur le serveur')
    }

    // On compare toujours le mot de passe, même si l'e-mail est faux, pour ne rien révéler par le temps de réponse
    const motDePasseCorrect = await compare(motDePasse, empreinteAdministrateur)
    const emailCorrect = email.trim().toLowerCase() === emailAdministrateur.toLowerCase()
    if (!emailCorrect || !motDePasseCorrect) throw new UnauthorizedException('Identifiants incorrects')

    const jeton = await this.jwtService.signAsync({ sub: 'administrateur', email: emailAdministrateur })
    return { jeton }
  }
}
