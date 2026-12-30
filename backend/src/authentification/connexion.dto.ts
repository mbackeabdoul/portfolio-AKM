import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class ConnexionDto {
  @IsEmail()
  email: string

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  motDePasse: string
}
