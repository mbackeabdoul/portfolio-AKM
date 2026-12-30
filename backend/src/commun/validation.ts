import { Transform } from 'class-transformer'
import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator'

// Une adresse web (https://...) ou un chemin local (/cv.pdf, hors //... et /\...) ou rien du tout.
export const MOTIF_ADRESSE = /^(https:\/\/\S+|\/(?![/\\])\S*|)$/
export const MESSAGE_ADRESSE = 'doit être une adresse commençant par https:// ou un chemin local (ou vide)'
export const MESSAGE_URL_HTTPS = 'doit être une adresse valide commençant par https:// (ou vide)'

export function estAdresseSure(valeur: unknown, autoriserCheminRelatif = false): boolean {
  if (typeof valeur !== 'string') return false
  if (valeur === '') return true
  if (/\s/.test(valeur)) return false

  if (valeur.startsWith('https://')) {
    try {
      const url = new URL(valeur)
      return url.protocol === 'https:' && Boolean(url.hostname)
    } catch {
      return false
    }
  }

  if (autoriserCheminRelatif && valeur.startsWith('/') && !valeur.startsWith('//') && !valeur.startsWith('/\\')) {
    try {
      const base = 'https://exemple.invalid'
      const url = new URL(valeur, base)
      return url.origin === base
    } catch {
      return false
    }
  }

  return false
}

export function EstAdresseSure(
  options: { autoriserCheminRelatif?: boolean } = {},
  validationOptions?: ValidationOptions,
) {
  const autoriserCheminRelatif = Boolean(options.autoriserCheminRelatif)
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'estAdresseSure',
      target: object.constructor,
      propertyName,
      constraints: [autoriserCheminRelatif],
      options: {
        message: (args: ValidationArguments) =>
          `${args.property} ${autoriserCheminRelatif ? MESSAGE_ADRESSE : MESSAGE_URL_HTTPS}`,
        ...validationOptions,
      },
      validator: {
        validate(valeur: unknown, args: ValidationArguments) {
          return estAdresseSure(valeur, Boolean(args.constraints[0]))
        },
      },
    })
  }
}

export const NettoyerChaine = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
