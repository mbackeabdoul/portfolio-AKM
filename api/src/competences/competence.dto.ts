import { PartialType } from '@nestjs/mapped-types'
import { IsArray, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator'
import { NettoyerChaine } from '../commun/validation'

export class CreerCompetenceDto {
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(60) categorie: string
  @IsOptional() @IsArray() @IsString({ each: true }) @MaxLength(40, { each: true }) technos?: string[]
  @IsOptional() @IsInt() ordre?: number
}

export class ModifierCompetenceDto extends PartialType(CreerCompetenceDto) {}
