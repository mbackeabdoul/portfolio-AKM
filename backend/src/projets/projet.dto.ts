import { PartialType } from '@nestjs/mapped-types'
import { ArrayMaxSize, IsArray, IsBoolean, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator'
import { EstAdresseSure, NettoyerChaine } from '../commun/validation'

export class CreerProjetDto {
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(80) nom: string
  @IsOptional() @IsString() @MaxLength(60) groupe?: string
  @IsOptional() @IsString() @MaxLength(160) type?: string
  @IsOptional() @IsString() @MaxLength(500) resume?: string
  @IsOptional() @IsArray() @ArrayMaxSize(20) @IsString({ each: true }) @MaxLength(300, { each: true }) points?: string[]
  @IsOptional() @IsArray() @ArrayMaxSize(30) @IsString({ each: true }) @MaxLength(40, { each: true }) technos?: string[]
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: true }) image?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: false }) lien?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: false }) code?: string
  @IsOptional() @IsIn(['', 'transfert']) animation?: string
  @IsOptional() @IsBoolean() vedette?: boolean
  @IsOptional() @IsBoolean() publie?: boolean
  @IsOptional() @IsInt() @Min(0) ordre?: number
}

export class ModifierProjetDto extends PartialType(CreerProjetDto) {}
