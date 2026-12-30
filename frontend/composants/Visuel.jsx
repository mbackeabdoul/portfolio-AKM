import Transfert from './Transfert'
import { optimiser } from '../bibliotheque/images'
import { urlSure } from '../bibliotheque/liens'

// Haut de la carte : capture si elle existe, animation de transfert si choisie, sinon bandeau avec le numéro
export default function Visuel({ projet, numero, styleGroupe }) {
  const groupe = projet.groupe?.trim()
  const imageSure = urlSure(projet.image, { autoriserCheminRelatif: true })
  if (imageSure) {
    return (
      <div className="visuel capture">
        <img src={optimiser(imageSure, 900)} alt={`Capture du projet ${projet.nom}`} loading="lazy" />
        {groupe && <span className="pastille">{groupe}</span>}
      </div>
    )
  }
  if (projet.animation === 'transfert') {
    return (
      <div className="visuel sombre">
        <Transfert />
        {groupe && <span className="pastille">{groupe}</span>}
      </div>
    )
  }
  return (
    <div className={'visuel vignette ' + styleGroupe} aria-hidden="true">
      <span className="numero">{numero}</span>
      {groupe && <span className="pastille">{groupe}</span>}
    </div>
  )
}
