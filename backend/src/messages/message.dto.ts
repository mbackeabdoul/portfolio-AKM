import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator'
import { NettoyerChaine } from '../commun/validation'

export class CreerMessageDto {
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(100) nom: string
  @NettoyerChaine() @IsEmail() @MaxLength(200) email: string
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(3000) message: string

  // Champ caché du formulaire : un robot le remplit, une vraie personne ne le voit pas
  @IsOptional() @IsString() @MaxLength(200) _gotcha?: string
}

export class MarquerLuDto {
  @IsBoolean() lu: boolean
}
