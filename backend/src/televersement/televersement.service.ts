import { BadRequestException, Injectable, InternalServerErrorException, Logger, OnModuleInit, ServiceUnavailableException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { v2 as cloudinary } from 'cloudinary'

const TYPES_ACCEPTES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf']
const FORMATS_IMAGES = ['jpg', 'jpeg', 'png', 'webp', 'gif']

export type TypeBinaireDetecte = 'jpeg' | 'png' | 'webp' | 'gif' | 'pdf' | null

// Vérifie les octets magiques réels du fichier pour éviter la falsification du Content-Type
export function detecterTypeFichier(buffer: Buffer): TypeBinaireDetecte {
  if (!Buffer.isBuffer(buffer) || buffer.length < 5) return null
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpeg'
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png'
  }
  if (buffer.length >= 6) {
    const enteteGif = buffer.subarray(0, 6).toString('ascii')
    if (enteteGif === 'GIF87a' || enteteGif === 'GIF89a') return 'gif'
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp'
  }
  if (buffer.subarray(0, 5).toString('ascii') === '%PDF-') return 'pdf'
  return null
}

@Injectable()
export class TeleversementService implements OnModuleInit {
  private readonly journal = new Logger(TeleversementService.name)
  private cloudinaryConfigure = false

  constructor(private readonly configuration: ConfigService) {}

  onModuleInit() {
    const urlCloudinary = this.configuration.get<string>('CLOUDINARY_URL')?.trim()
    if (urlCloudinary) {
      process.env.CLOUDINARY_URL = urlCloudinary
      cloudinary.config(true)
    }
    this.cloudinaryConfigure = Boolean(cloudinary.config({ secure: true }).cloud_name)
  }

  envoyer(fichier: Express.Multer.File): Promise<{ url: string; identifiant: string }> {
    if (!TYPES_ACCEPTES.includes(fichier.mimetype)) {
      throw new BadRequestException('Format refusé : envoyez une image (JPG, PNG, WebP, GIF) ou un PDF')
    }
    const typeDetecte = detecterTypeFichier(fichier.buffer)
    const estPdf = fichier.mimetype === 'application/pdf'
    if (!typeDetecte || (estPdf && typeDetecte !== 'pdf') || (!estPdf && typeDetecte === 'pdf')) {
      throw new BadRequestException('Contenu du fichier invalide ou incohérent avec son format déclaré')
    }
    if (!this.cloudinaryConfigure) {
      throw new ServiceUnavailableException('Cloudinary n’est pas configuré (variable CLOUDINARY_URL)')
    }

    const optionsUpload = estPdf
      ? { folder: 'portfolio', resource_type: 'auto' as const, allowed_formats: ['pdf'] }
      : { folder: 'portfolio', resource_type: 'image' as const, allowed_formats: FORMATS_IMAGES }

    return new Promise((resoudre, rejeter) => {
      const flux = cloudinary.uploader.upload_stream(optionsUpload, (erreur, resultat) => {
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
