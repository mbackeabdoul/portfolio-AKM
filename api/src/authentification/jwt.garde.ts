import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Request } from 'express'

// Garde : laisse passer seulement les requêtes qui portent un jeton valide (« Authorization: Bearer ... »)
@Injectable()
export class GardeJwt implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(contexte: ExecutionContext): Promise<boolean> {
    const requete = contexte.switchToHttp().getRequest<Request>()
    const [type, jeton] = (requete.headers.authorization ?? '').split(' ')
    if (type !== 'Bearer' || !jeton) throw new UnauthorizedException('Connexion requise')
    try {
      await this.jwtService.verifyAsync(jeton)
      return true
    } catch {
      throw new UnauthorizedException('Session expirée ou invalide')
    }
  }
}
