import { PartialType } from '@nestjs/mapped-types'
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator'
import { NettoyerChaine } from '../commun/validation'

export class CreerEtapeDto {
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(60) date: string
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(100) titre: string
  @IsOptional() @IsString() @MaxLength(300) texte?: string
  @IsOptional() @IsInt() ordre?: number
}

export class ModifierEtapeDto extends PartialType(CreerEtapeDto) {}
