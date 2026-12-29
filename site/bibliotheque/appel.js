// Appelle l'API depuis le navigateur, en passant par le site (le jeton reste dans un cookie invisible au JavaScript)
export async function appeler(chemin, { methode = 'GET', corps, formulaire } = {}) {
  const options = { method: methode, headers: {}, cache: 'no-store' }
  if (corps !== undefined) {
    options.headers['content-type'] = 'application/json'
    options.body = JSON.stringify(corps)
  }
  if (formulaire) options.body = formulaire

  const reponse = await fetch(`/api/serveur/${chemin}`, options)
  if (reponse.status === 401) {
    window.location.reload() // session expirée : on retombe sur la page de connexion
    throw new Error('Session expirée')
  }
  const texte = await reponse.text()
  let donnees = null
  if (texte) {
    try {
      donnees = JSON.parse(texte)
    } catch {
      if (!reponse.ok) throw new Error(`Erreur serveur (${reponse.status})`)
      throw new Error('Réponse invalide du serveur')
    }
  }
  if (!reponse.ok) {
    const message = Array.isArray(donnees?.message) ? donnees.message.join(' · ') : donnees?.message
    throw new Error(message || `Erreur serveur (${reponse.status})`)
  }
  return donnees
}
