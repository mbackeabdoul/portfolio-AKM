'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Connexion() {
  const routeur = useRouter()
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [erreur, setErreur] = useState('')

  async function seConnecter(e) {
    e.preventDefault()
    setErreur('')
    setEnvoiEnCours(true)
    const saisie = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const reponse = await fetch('/api/connexion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(saisie) })
      if (!reponse.ok) {
        const donnees = await reponse.json().catch(() => ({}))
        throw new Error(donnees.message || 'Connexion impossible')
      }
      routeur.refresh()
    } catch (erreurConnexion) {
      setErreur(erreurConnexion.message)
    } finally {
      setEnvoiEnCours(false)
    }
  }

  return (
    <div className="admin admin-centre">
      <form className="admin-connexion" onSubmit={seConnecter}>
        <h1>Administration</h1>
        <div className="admin-champ">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="admin-champ">
          <label htmlFor="motDePasse">Mot de passe</label>
          <input id="motDePasse" name="motDePasse" type="password" autoComplete="current-password" required />
        </div>
        <button type="submit" className="admin-bouton" disabled={envoiEnCours}>{envoiEnCours ? 'Connexion…' : 'Se connecter'}</button>
        {erreur && <p className="admin-erreur">{erreur}</p>}
      </form>
    </div>
  )
}
