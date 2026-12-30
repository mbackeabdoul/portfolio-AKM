'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const messagesEtat = {
  envoi: 'Envoi en cours…',
  reussi: 'Merci ! Votre message est bien parti.',
  limite: 'Trop de messages envoyés : réessayez dans une minute.',
  echec: 'Oups, l’envoi a échoué. Écrivez-moi directement par e-mail.',
}

export default function Contact() {
  const [etat, setEtat] = useState('repos') // repos | envoi | reussi | echec

  async function envoyer(e) {
    e.preventDefault()
    const formulaire = e.currentTarget
    const saisie = Object.fromEntries(new FormData(formulaire))
    setEtat('envoi')
    try {
      const reponse = await fetch('/api/serveur/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(saisie),
      })
      if (reponse.status === 429) {
        setEtat('limite')
        return
      }
      if (!reponse.ok) throw new Error('envoi refusé')
      formulaire.reset()
      setEtat('reussi')
    } catch {
      setEtat('echec')
    }
  }

  return (
    <form onSubmit={envoyer}>
      <input name="nom" placeholder="Votre nom" aria-label="Votre nom" maxLength={100} required />
      <input name="email" type="email" placeholder="Votre e-mail" aria-label="Votre e-mail" maxLength={200} required />
      <textarea name="message" rows="4" placeholder="Votre message" aria-label="Votre message" maxLength={3000} required />
      <input className="piege" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <motion.button type="submit" className="bouton plein" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} disabled={etat === 'envoi'}>
        {etat === 'envoi' ? 'Envoi…' : 'Envoyer →'}
      </motion.button>
      <div aria-live="polite">
        <AnimatePresence>
          {messagesEtat[etat] && (
            <motion.p key={etat} className={'statut ' + (etat === 'limite' ? 'echec' : etat)} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {messagesEtat[etat]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
