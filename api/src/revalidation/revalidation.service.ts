import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

// Après chaque modification, prévient le site Next.js pour qu'il se mette à jour tout de suite
@Injectable()
export class RevalidationService {
  private readonly journal = new Logger(RevalidationService.name)

  constructor(private readonly configuration: ConfigService) {}

  async declencher() {
    const adresseSite = this.configuration.get<string>('SITE_URL')?.replace(/\/+$/, '')
    const secret = this.configuration.get<string>('SECRET_REVALIDATION')
    if (!adresseSite || !secret) return
    try {
      const reponse = await fetch(`${adresseSite}/api/revalider`, {
        method: 'POST',
        headers: { 'x-secret': secret },
        signal: AbortSignal.timeout(3000),
      })
      if (!reponse.ok) {
        this.journal.warn(`La revalidation du site a échoué (HTTP ${reponse.status}).`)
      }
    } catch {
      this.journal.warn('Le site n’a pas pu être prévenu : il se mettra à jour dans la minute qui suit.')
    }
  }
}
