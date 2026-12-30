import { PartialType } from '@nestjs/mapped-types'
import { ArrayMaxSize, IsArray, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator'
import { NettoyerChaine } from '../commun/validation'

export class CreerCompetenceDto {
  @NettoyerChaine() @IsString() @IsNotEmpty() @MaxLength(60) categorie: string
  @IsOptional() @IsArray() @ArrayMaxSize(30) @IsString({ each: true }) @MaxLength(40, { each: true }) technos?: string[]
  @IsOptional() @IsInt() @Min(0) ordre?: number
}

export class ModifierCompetenceDto extends PartialType(CreerCompetenceDto) {}
