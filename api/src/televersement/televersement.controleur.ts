import { BadRequestException, Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { GardeJwt } from '../authentification/jwt.garde'
import { TeleversementService } from './televersement.service'

@Controller('televersements')
export class TeleversementControleur {
  constructor(private readonly televersementService: TeleversementService) {}

  // Reçoit un fichier (champ « fichier », 8 Mo au maximum) et le renvoie vers Cloudinary
  @UseGuards(GardeJwt)
  @Post()
  @UseInterceptors(FileInterceptor('fichier', { limits: { fileSize: 8 * 1024 * 1024 } }))
  envoyer(@UploadedFile() fichier: Express.Multer.File) {
    if (!fichier) throw new BadRequestException('Aucun fichier reçu')
    return this.televersementService.envoyer(fichier)
  }
}
