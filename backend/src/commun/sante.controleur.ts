import { Controller, Get } from '@nestjs/common'
import { SkipThrottle } from '@nestjs/throttler'

@SkipThrottle()
@Controller('sante')
export class SanteControleur {
  @Get()
  verifier() {
    return { statut: 'ok' }
  }
}
