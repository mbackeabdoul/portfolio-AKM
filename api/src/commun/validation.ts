import { Transform } from 'class-transformer'

// Une adresse web (https://...) ou un chemin local (/cv.pdf, hors //...) ou rien du tout.
// Refuse par exemple « javascript:... », « http://... » et « //evil.com ».
export const MOTIF_ADRESSE = /^(https:\/\/\S+|\/(?!\/)\S*|)$/
export const MESSAGE_ADRESSE = 'doit être une adresse commençant par https:// (ou vide)'

export const NettoyerChaine = () => Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
