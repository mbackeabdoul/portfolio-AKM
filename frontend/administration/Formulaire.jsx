'use client'

import { useState } from 'react'
import { appeler } from '../bibliotheque/appel'

// Transforme un élément de la base en valeurs de formulaire (les listes deviennent un texte, une valeur par ligne)
function versSaisie(champs, valeurs) {
  const saisie = {}
  for (const champ of champs) {
    const valeur = valeurs[champ.nom]
    if (champ.type === 'liste') saisie[champ.nom] = (valeur ?? []).join('\n')
    else if (champ.type === 'case') saisie[champ.nom] = Boolean(valeur)
    else saisie[champ.nom] = valeur === undefined || valeur === null ? '' : String(valeur)
  }
  return saisie
}

// L'inverse : ce qu'on envoie à l'API
function versDonnees(champs, saisie) {
  const donnees = {}
  for (const champ of champs) {
    const valeur = saisie[champ.nom]
    if (champ.type === 'liste') donnees[champ.nom] = valeur.split('\n').map((ligne) => ligne.trim()).filter(Boolean)
    else if (champ.type === 'nombre') donnees[champ.nom] = Math.round(Number(valeur) || 0)
    else if (champ.type === 'case') donnees[champ.nom] = valeur
    else donnees[champ.nom] = valeur.trim()
  }
  return donnees
}

// Bouton « Choisir un fichier » : envoie vers Cloudinary (via l'API) puis garde l'adresse reçue
function ChampTeleversement({ champ, valeur, surChangement }) {
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [erreur, setErreur] = useState('')
  const estImage = champ.type === 'image'

  async function envoyer(e) {
    const fichier = e.target.files[0]
    if (!fichier) return
    setErreur('')
    setEnvoiEnCours(true)
    try {
      const formulaire = new FormData()
      formulaire.append('fichier', fichier)
      const reponse = await appeler('televersements', { methode: 'POST', formulaire })
      surChangement(reponse.url)
    } catch (erreurEnvoi) {
      setErreur(erreurEnvoi.message)
    } finally {
      setEnvoiEnCours(false)
      e.target.value = ''
    }
  }

  return (
    <div className="admin-televersement">
      {valeur && estImage && <img src={valeur} alt="Aperçu" className="admin-apercu" />}
      {valeur && !estImage && <a href={valeur} target="_blank" rel="noopener noreferrer" className="admin-lien">{valeur}</a>}
      <div className="admin-ligne">
        <label className="admin-bouton">
          {envoiEnCours ? 'Envoi…' : valeur ? 'Remplacer' : estImage ? 'Choisir une image' : 'Choisir un PDF'}
          <input type="file" className="admin-fichier-cache" accept={estImage ? 'image/jpeg,image/png,image/webp,image/gif' : 'application/pdf'} onChange={envoyer} disabled={envoiEnCours} />
        </label>
        {valeur && <button type="button" className="admin-bouton secondaire" onClick={() => surChangement('')}>Retirer</button>}
      </div>
      {erreur && <p className="admin-erreur">{erreur}</p>}
    </div>
  )
}

export default function Formulaire({ champs, valeurs, libelleBouton = 'Enregistrer', surEnregistrer, surAnnuler }) {
  const [saisie, setSaisie] = useState(() => versSaisie(champs, valeurs))
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [erreur, setErreur] = useState('')
  const [confirmation, setConfirmation] = useState('')

  function modifier(nom, valeur) {
    setSaisie((precedente) => ({ ...precedente, [nom]: valeur }))
    setConfirmation('')
  }

  async function soumettre(e) {
    e.preventDefault()
    setErreur('')
    setEnvoiEnCours(true)
    try {
      await surEnregistrer(versDonnees(champs, saisie))
      setConfirmation('Enregistré. Le site est mis à jour.')
    } catch (erreurEnregistrement) {
      setErreur(erreurEnregistrement.message)
    } finally {
      setEnvoiEnCours(false)
    }
  }

  return (
    <form className="admin-formulaire" onSubmit={soumettre}>
      {champs.map((champ) => (
        <div key={champ.nom} className={'admin-champ' + (champ.type === 'case' ? ' case' : '')}>
          {champ.type === 'case' ? (
            <label className="admin-case"><input type="checkbox" checked={saisie[champ.nom]} onChange={(e) => modifier(champ.nom, e.target.checked)} /> {champ.etiquette}</label>
          ) : (
            <>
              <label htmlFor={'champ-' + champ.nom}>{champ.etiquette}{champ.requis && ' *'}</label>
              {champ.type === 'zone' && <textarea id={'champ-' + champ.nom} rows="4" value={saisie[champ.nom]} onChange={(e) => modifier(champ.nom, e.target.value)} />}
              {champ.type === 'liste' && <textarea id={'champ-' + champ.nom} rows="5" value={saisie[champ.nom]} onChange={(e) => modifier(champ.nom, e.target.value)} />}
              {champ.type === 'choix' && (
                <select id={'champ-' + champ.nom} value={saisie[champ.nom]} onChange={(e) => modifier(champ.nom, e.target.value)}>
                  {champ.options.map(([valeur, nom]) => <option key={valeur} value={valeur}>{nom}</option>)}
                </select>
              )}
              {(champ.type === 'texte' || champ.type === 'nombre') && (
                <>
                  <input id={'champ-' + champ.nom} type={champ.type === 'nombre' ? 'number' : 'text'} value={saisie[champ.nom]} placeholder={champ.placeholder} required={champ.requis} list={champ.suggestions ? 'suggestions-' + champ.nom : undefined} onChange={(e) => modifier(champ.nom, e.target.value)} />
                  {champ.suggestions && <datalist id={'suggestions-' + champ.nom}>{champ.suggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}</datalist>}
                </>
              )}
              {(champ.type === 'image' || champ.type === 'fichier') && <ChampTeleversement champ={champ} valeur={saisie[champ.nom]} surChangement={(adresse) => modifier(champ.nom, adresse)} />}
            </>
          )}
          {champ.aide && <small>{champ.aide}</small>}
        </div>
      ))}
      <div className="admin-ligne">
        <button type="submit" className="admin-bouton" disabled={envoiEnCours}>{envoiEnCours ? 'Enregistrement…' : libelleBouton}</button>
        {surAnnuler && <button type="button" className="admin-bouton secondaire" onClick={surAnnuler}>Fermer</button>}
        {confirmation && <span className="admin-succes">{confirmation}</span>}
      </div>
      {erreur && <p className="admin-erreur">{erreur}</p>}
    </form>
  )
}
