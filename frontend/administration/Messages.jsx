'use client'

import { useCallback, useEffect, useState } from 'react'
import { appeler } from '../bibliotheque/appel'

export default function Messages({ surChangementNonLus }) {
  const [messages, setMessages] = useState(null)
  const [actionEnCours, setActionEnCours] = useState(false)
  const [erreur, setErreur] = useState('')

  const charger = useCallback(async () => {
    try {
      const liste = await appeler('messages')
      setMessages(liste)
      surChangementNonLus?.(liste.filter((message) => !message.lu).length)
    } catch (erreurChargement) {
      setErreur(erreurChargement.message)
    }
  }, [surChangementNonLus])

  useEffect(() => { charger() }, [charger])

  async function basculerLu(message) {
    if (actionEnCours) return
    setErreur('')
    setActionEnCours(true)
    try {
      await appeler(`messages/${message._id}`, { methode: 'PATCH', corps: { lu: !message.lu } })
      await charger()
    } catch (erreurAction) {
      setErreur(erreurAction.message)
    } finally {
      setActionEnCours(false)
    }
  }

  async function supprimer(message) {
    if (actionEnCours) return
    if (!window.confirm(`Supprimer le message de ${message.nom} ?`)) return
    setErreur('')
    setActionEnCours(true)
    try {
      await appeler(`messages/${message._id}`, { methode: 'DELETE' })
      await charger()
    } catch (erreurAction) {
      setErreur(erreurAction.message)
    } finally {
      setActionEnCours(false)
    }
  }

  if (!messages) return <p className="admin-vide">{erreur || 'Chargement…'}</p>
  if (messages.length === 0) return <p className="admin-vide">{erreur || 'Aucun message pour le moment.'}</p>

  return (
    <>
      {erreur && <p className="admin-erreur">{erreur}</p>}
      <ul className="admin-messages">
      {messages.map((message) => (
        <li key={message._id} className={message.lu ? 'lu' : ''}>
          <div className="admin-ligne entete">
            <b>{message.nom}</b>
            <a href={'mailto:' + message.email} className="admin-lien">{message.email}</a>
            <span>{new Date(message.createdAt).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}</span>
          </div>
          <p>{message.message}</p>
          <div className="admin-ligne">
            <button className="admin-bouton secondaire" disabled={actionEnCours} onClick={() => basculerLu(message)}>{message.lu ? 'Marquer non lu' : 'Marquer lu'}</button>
            <button className="admin-bouton danger" disabled={actionEnCours} onClick={() => supprimer(message)}>Supprimer</button>
          </div>
        </li>
      ))}
      </ul>
    </>
  )
}
