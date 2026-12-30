import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common'
import { Response } from 'express'
import { Error as MongooseError } from 'mongoose'

@Catch(MongooseError.ValidationError)
export class FiltreValidationMongoose implements ExceptionFilter {
  catch(exception: MongooseError.ValidationError, hote: ArgumentsHost) {
    const reponse = hote.switchToHttp().getResponse<Response>()
    const messages = Object.values(exception.errors).map((erreur) => erreur.message)
    reponse.status(HttpStatus.BAD_REQUEST).json({
      statusCode: HttpStatus.BAD_REQUEST,
      message: messages.length ? messages : ['Données invalides'],
      error: 'Bad Request',
    })
  }
}
