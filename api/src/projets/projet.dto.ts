import { PartialType } from '@nestjs/mapped-types'
import { IsArray, IsBoolean, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator'
import { MESSAGE_ADRESSE, MOTIF_ADRESSE, NettoyerChaine } from '../commun/validation'

export class CreerProjetDto {
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(80) nom: string
  @IsOptional() @IsString() @MaxLength(60) groupe?: string
  @IsOptional() @IsString() @MaxLength(160) type?: string
  @IsOptional() @IsString() @MaxLength(500) resume?: string
  @IsOptional() @IsArray() @IsString({ each: true }) @MaxLength(300, { each: true }) points?: string[]
  @IsOptional() @IsArray() @IsString({ each: true }) @MaxLength(40, { each: true }) technos?: string[]
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `image ${MESSAGE_ADRESSE}` }) image?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `lien ${MESSAGE_ADRESSE}` }) lien?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `code ${MESSAGE_ADRESSE}` }) code?: string
  @IsOptional() @IsIn(['', 'transfert']) animation?: string
  @IsOptional() @IsBoolean() vedette?: boolean
  @IsOptional() @IsBoolean() publie?: boolean
  @IsOptional() @IsInt() ordre?: number
}

export class ModifierProjetDto extends PartialType(CreerProjetDto) {}
