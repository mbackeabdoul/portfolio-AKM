import { Injectable } from '@nestjs/common'
import { ThrottlerGuard } from '@nestjs/throttler'
import { RequeteAvecBff } from './garde-bff'

// Utilise l'adresse IP réelle du visiteur transmise par le BFF authentifié afin d'éviter un quota partagé derrière Netlify
@Injectable()
export class GardeDebit extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    const requete = req as RequeteAvecBff
    if (requete.bffAuthentifie) {
      const brut = requete.headers['x-client-ip']
      const entete = Array.isArray(brut) ? brut[0] : brut
      const ipClient = typeof entete === 'string' ? entete.split(',')[0].trim() : ''
      if (ipClient && ipClient.length <= 64 && !/\s/.test(ipClient)) {
        return ipClient
      }
    }
    return super.getTracker(req)
  }
}
