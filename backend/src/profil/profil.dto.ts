import { IsArray, IsInt, IsOptional, IsString, Matches, MaxLength, Min } from 'class-validator'
import { MESSAGE_ADRESSE, MOTIF_ADRESSE } from '../commun/validation'

export class ModifierProfilDto {
  @IsOptional() @IsString() @MaxLength(120) nom?: string
  @IsOptional() @IsString() @MaxLength(200) etiquette?: string
  @IsOptional() @IsArray() @IsString({ each: true }) @MaxLength(120, { each: true }) titre?: string[]
  @IsOptional() @IsString() @MaxLength(600) accroche?: string
  @IsOptional() @IsArray() @IsString({ each: true }) @MaxLength(60, { each: true }) mantra?: string[]
  @IsOptional() @IsString() @MaxLength(300) aProposAccroche?: string
  @IsOptional() @IsString() @MaxLength(2000) aPropos?: string
  @IsOptional() @IsInt() @Min(0) stages?: number
  @IsOptional() @IsInt() @Min(0) formations?: number
  @IsOptional() @IsString() @MaxLength(300) contactTexte?: string
  @IsOptional() @IsString() @MaxLength(200) email?: string
  @IsOptional() @IsString() @MaxLength(40) telephone?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `github ${MESSAGE_ADRESSE}` }) github?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `linkedin ${MESSAGE_ADRESSE}` }) linkedin?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `cv ${MESSAGE_ADRESSE}` }) cv?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `photoPortrait ${MESSAGE_ADRESSE}` }) photoPortrait?: string
  @IsOptional() @IsString() @MaxLength(500) @Matches(MOTIF_ADRESSE, { message: `photoBureau ${MESSAGE_ADRESSE}` }) photoBureau?: string
}
