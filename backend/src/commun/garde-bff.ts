import { createHash, timingSafeEqual } from 'node:crypto'
import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Request } from 'express'

export interface RequeteAvecBff extends Request {
  bffAuthentifie?: boolean
}

function comparerSecrets(fourni: string, attendu: string): boolean {
  const a = createHash('sha256').update(fourni).digest()
  const b = createHash('sha256').update(attendu).digest()
  return timingSafeEqual(a, b)
}

// Lorsque SECRET_BFF est défini, réserve l'API au serveur Next.js (BFF) sauf /sante
@Injectable()
export class GardeBff implements CanActivate {
  constructor(private readonly configuration: ConfigService) {}

  canActivate(contexte: ExecutionContext): boolean {
    const secretAttendu = this.configuration.get<string>('SECRET_BFF')?.trim()
    if (!secretAttendu) return true

    const requete = contexte.switchToHttp().getRequest<RequeteAvecBff>()
    if (requete.method === 'GET' && requete.path === '/sante') return true

    const secretFourni = requete.headers['x-bff-secret']
    if (typeof secretFourni !== 'string' || !comparerSecrets(secretFourni, secretAttendu)) {
      throw new ForbiddenException('Accès réservé au serveur applicatif')
    }
    requete.bffAuthentifie = true
    return true
  }
}
