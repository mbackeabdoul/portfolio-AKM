'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { appeler } from '../bibliotheque/appel'
import { configurations } from './champs'
import GestionListe from './GestionListe'
import EditeurProfil from './EditeurProfil'
import Messages from './Messages'

const onglets = [
  ['projets', 'Projets'],
  ['competences', 'Compétences'],
  ['parcours', 'Parcours'],
  ['profil', 'Profil et textes'],
  ['messages', 'Messages'],
]

export default function TableauDeBord() {
  const routeur = useRouter()
  const [ongletActif, setOngletActif] = useState('projets')
  const [nonLus, setNonLus] = useState(0)
  const [deconnexionEnCours, setDeconnexionEnCours] = useState(false)

  useEffect(() => {
    appeler('messages/compteur')
      .then((donnees) => {
        if (typeof donnees?.nonLus === 'number') setNonLus(donnees.nonLus)
      })
      .catch(() => {
        appeler('messages')
          .then((liste) => {
            if (Array.isArray(liste)) setNonLus(liste.filter((message) => !message.lu).length)
          })
          .catch(() => {})
      })
  }, [])

  async function deconnecter() {
    if (deconnexionEnCours) return
    setDeconnexionEnCours(true)
    try {
      await fetch('/api/deconnexion', { method: 'POST' })
    } catch {
      // On rafraîchit quand même pour relire l'état de session
    } finally {
      setDeconnexionEnCours(false)
      routeur.refresh()
    }
  }

  return (
    <div className="admin">
      <header className="admin-entete">
        <b>Administration</b>
        <a href="/" target="_blank" rel="noopener noreferrer" className="admin-lien">Voir le site ↗</a>
        <button className="admin-bouton secondaire" disabled={deconnexionEnCours} onClick={deconnecter}>{deconnexionEnCours ? 'Déconnexion…' : 'Se déconnecter'}</button>
      </header>
      <main className="admin-contenu">
        <div className="admin-onglets" role="tablist">
          {onglets.map(([id, nom]) => (
            <button key={id} role="tab" aria-selected={ongletActif === id} className="admin-onglet" onClick={() => setOngletActif(id)}>
              {nom}{id === 'messages' && nonLus > 0 && <span className="admin-pastille">{nonLus}</span>}
            </button>
          ))}
        </div>
        {configurations[ongletActif] && <GestionListe key={ongletActif} configuration={configurations[ongletActif]} />}
        {ongletActif === 'profil' && <EditeurProfil />}
        {ongletActif === 'messages' && <Messages surChangementNonLus={setNonLus} />}
      </main>
    </div>
  )
}
