import { ArrayMaxSize, IsArray, IsEmail, IsInt, IsOptional, IsString, MaxLength, Min, ValidateIf } from 'class-validator'
import { EstAdresseSure } from '../commun/validation'

export class ModifierProfilDto {
  @IsOptional() @IsString() @MaxLength(120) nom?: string
  @IsOptional() @IsString() @MaxLength(200) etiquette?: string
  @IsOptional() @IsArray() @ArrayMaxSize(10) @IsString({ each: true }) @MaxLength(120, { each: true }) titre?: string[]
  @IsOptional() @IsString() @MaxLength(600) accroche?: string
  @IsOptional() @IsArray() @ArrayMaxSize(10) @IsString({ each: true }) @MaxLength(60, { each: true }) mantra?: string[]
  @IsOptional() @IsString() @MaxLength(300) aProposAccroche?: string
  @IsOptional() @IsString() @MaxLength(2000) aPropos?: string
  @IsOptional() @IsInt() @Min(0) stages?: number
  @IsOptional() @IsInt() @Min(0) formations?: number
  @IsOptional() @IsString() @MaxLength(300) contactTexte?: string
  @IsOptional() @IsString() @MaxLength(200) @ValidateIf((o) => o.email !== undefined && o.email !== '') @IsEmail() email?: string
  @IsOptional() @IsString() @MaxLength(40) telephone?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: false }) github?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: false }) linkedin?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: true }) cv?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: true }) photoPortrait?: string
  @IsOptional() @IsString() @MaxLength(500) @EstAdresseSure({ autoriserCheminRelatif: true }) photoBureau?: string
}
