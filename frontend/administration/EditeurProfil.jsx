'use client'

import { useEffect, useState } from 'react'
import { appeler } from '../bibliotheque/appel'
import { champsProfil } from './champs'
import Formulaire from './Formulaire'

export default function EditeurProfil() {
  const [profil, setProfil] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    appeler('profil').then(setProfil).catch((erreurChargement) => setErreur(erreurChargement.message))
  }, [])

  if (!profil) return <p className="admin-vide">{erreur || 'Chargement…'}</p>

  return (
    <div className="admin-panneau">
      <Formulaire champs={champsProfil} valeurs={profil} surEnregistrer={(donnees) => appeler('profil', { methode: 'PUT', corps: donnees })} />
    </div>
  )
}
