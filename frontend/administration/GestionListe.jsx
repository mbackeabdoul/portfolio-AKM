'use client'

import { useCallback, useEffect, useState } from 'react'
import { appeler } from '../bibliotheque/appel'
import Formulaire from './Formulaire'

// Liste + formulaire pour les projets, les compétences et le parcours
export default function GestionListe({ configuration }) {
  const { chemin, nouveau, champs, valeursParDefaut, nomElement, detailElement } = configuration
  const [elements, setElements] = useState(null)
  const [elementEnEdition, setElementEnEdition] = useState(null) // null, 'nouveau' ou un élément
  const [actionEnCours, setActionEnCours] = useState(false)
  const [erreur, setErreur] = useState('')

  const charger = useCallback(async () => {
    try {
      setElements(await appeler(`${chemin}/administration`))
    } catch (erreurChargement) {
      setErreur(erreurChargement.message)
    }
  }, [chemin])

  useEffect(() => { charger() }, [charger])

  async function enregistrer(donnees) {
    if (elementEnEdition === 'nouveau') await appeler(chemin, { methode: 'POST', corps: donnees })
    else await appeler(`${chemin}/${elementEnEdition._id}`, { methode: 'PATCH', corps: donnees })
    setElementEnEdition(null)
    await charger()
  }

  async function supprimer(element) {
    if (actionEnCours) return
    if (!window.confirm(`Supprimer « ${nomElement(element)} » ? Cette action est définitive.`)) return
    setErreur('')
    setActionEnCours(true)
    try {
      await appeler(`${chemin}/${element._id}`, { methode: 'DELETE' })
      await charger()
    } catch (erreurSuppression) {
      setErreur(erreurSuppression.message)
    } finally {
      setActionEnCours(false)
    }
  }

  // Échange la position de l'élément avec son voisin, puis renumérote 1, 2, 3...
  async function deplacer(rang, sens) {
    if (actionEnCours) return
    const nouvelOrdre = [...elements]
    const voisin = rang + sens
    if (voisin < 0 || voisin >= nouvelOrdre.length) return
    ;[nouvelOrdre[rang], nouvelOrdre[voisin]] = [nouvelOrdre[voisin], nouvelOrdre[rang]]
    setErreur('')
    setActionEnCours(true)
    try {
      for (const [position, element] of nouvelOrdre.entries()) {
        if (element.ordre !== position + 1) await appeler(`${chemin}/${element._id}`, { methode: 'PATCH', corps: { ordre: position + 1 } })
      }
      await charger()
    } catch (erreurDeplacement) {
      setErreur(erreurDeplacement.message)
    } finally {
      setActionEnCours(false)
    }
  }

  if (!elements) return <p className="admin-vide">{erreur || 'Chargement…'}</p>

  const prochainePosition = elements.reduce((plusGrande, element) => Math.max(plusGrande, element.ordre ?? 0), 0) + 1

  return (
    <div>
      <div className="admin-barre">
        <p>{elements.length} élément(s)</p>
        <button className="admin-bouton" onClick={() => setElementEnEdition('nouveau')}>+ {nouveau}</button>
      </div>
      {erreur && <p className="admin-erreur">{erreur}</p>}

      {elementEnEdition && (
        <div className="admin-panneau">
          <h3>{elementEnEdition === 'nouveau' ? nouveau : `Modifier : ${nomElement(elementEnEdition)}`}</h3>
          <Formulaire
            key={elementEnEdition === 'nouveau' ? 'nouveau' : elementEnEdition._id}
            champs={champs}
            valeurs={elementEnEdition === 'nouveau' ? { ...valeursParDefaut, ordre: prochainePosition } : elementEnEdition}
            libelleBouton={elementEnEdition === 'nouveau' ? 'Ajouter' : 'Enregistrer'}
            surEnregistrer={enregistrer}
            surAnnuler={() => setElementEnEdition(null)}
          />
        </div>
      )}

      <ul className="admin-liste">
        {elements.map((element, rang) => (
          <li key={element._id}>
            <div className="admin-position">{rang + 1}</div>
            <div className="admin-texte">
              <b>{nomElement(element)}</b>
              <span>{detailElement(element)}</span>
            </div>
            <div className="admin-actions">
              <button className="admin-icone" aria-label="Monter" disabled={actionEnCours || rang === 0} onClick={() => deplacer(rang, -1)}>↑</button>
              <button className="admin-icone" aria-label="Descendre" disabled={actionEnCours || rang === elements.length - 1} onClick={() => deplacer(rang, 1)}>↓</button>
              <button className="admin-bouton secondaire" disabled={actionEnCours} onClick={() => setElementEnEdition(element)}>Modifier</button>
              <button className="admin-bouton danger" disabled={actionEnCours} onClick={() => supprimer(element)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
