import { BadRequestException, Injectable, InternalServerErrorException, Logger, ServiceUnavailableException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { v2 as cloudinary } from 'cloudinary'

const TYPES_ACCEPTES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf']

@Injectable()
export class TeleversementService {
  private readonly journal = new Logger(TeleversementService.name)

  constructor(private readonly configuration: ConfigService) {}

  envoyer(fichier: Express.Multer.File): Promise<{ url: string; identifiant: string }> {
    if (!TYPES_ACCEPTES.includes(fichier.mimetype)) {
      throw new BadRequestException('Format refusé : envoyez une image (JPG, PNG, WebP, GIF) ou un PDF')
    }
    const urlCloudinary = this.configuration.get<string>('CLOUDINARY_URL')
    if (urlCloudinary) {
      process.env.CLOUDINARY_URL = urlCloudinary
      cloudinary.config(true)
    }
    // Lit la variable CLOUDINARY_URL du fichier .env après chargement de ConfigModule
    if (!cloudinary.config({ secure: true }).cloud_name) {
      throw new ServiceUnavailableException('Cloudinary n’est pas configuré (variable CLOUDINARY_URL)')
    }

    return new Promise((resoudre, rejeter) => {
      const flux = cloudinary.uploader.upload_stream({ folder: 'portfolio', resource_type: 'auto' }, (erreur, resultat) => {
        if (erreur || !resultat) {
          this.journal.error(`Échec Cloudinary : ${erreur?.message ?? 'réponse vide'}`)
          return rejeter(new InternalServerErrorException('L’envoi vers Cloudinary a échoué'))
        }
        resoudre({ url: resultat.secure_url, identifiant: resultat.public_id })
      })
      flux.end(fichier.buffer)
    })
  }
}
