'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import Titre from './Titre'
import Techno from './Techno'
import Visuel from './Visuel'
import { urlSure } from '../bibliotheque/liens'

const STYLES_GROUPES = ['academy', 'stage', 'autre']
const LIMITE_MOBILE = 4

// Carte qui s'incline légèrement vers la souris
function Carte({ projet, numero, styleGroupe }) {
  const [detailsOuverts, setDetailsOuverts] = useState(false)
  const rx = useSpring(useMotionValue(0))
  const ry = useSpring(useMotionValue(0))

  function incliner(e) {
    const zone = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - zone.left) / zone.width - 0.5) * 6)
    rx.set(((e.clientY - zone.top) / zone.height - 0.5) * -6)
  }

  const lienDemo = urlSure(projet.lien, { autoriserCheminRelatif: false })
  const lienCode = urlSure(projet.code, { autoriserCheminRelatif: false })
  const hoteCode = lienCode ? new URL(lienCode).hostname : ''
  const libelleCode =
    hoteCode === 'github.com' || hoteCode.endsWith('.github.com')
      ? 'GitHub ↗'
      : hoteCode === 'gitlab.com' || hoteCode.endsWith('.gitlab.com')
        ? 'GitLab ↗'
        : 'Code source ↗'
  const points = projet.points ?? []

  return (
    <motion.article className="projet" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} onMouseMove={incliner} onMouseLeave={() => { rx.set(0); ry.set(0) }}>
      <Visuel projet={projet} numero={numero} styleGroupe={styleGroupe} />
      <div className="projet-corps">
        <h3>{projet.nom}</h3>
        {projet.type && <p className="sous-titre">{projet.type}</p>}
        {projet.resume && <p className="resume">{projet.resume}</p>}
        {points.length > 0 && (
          <>
            <ul className={'points-projet' + (detailsOuverts ? ' ouverts' : '')}>
              {points.map((point, index) => <li key={`${point}-${index}`}>{point}</li>)}
            </ul>
            <button
              type="button"
              className="bouton-details-mobile"
              aria-expanded={detailsOuverts}
              onClick={() => setDetailsOuverts((ouvert) => !ouvert)}
            >
              {detailsOuverts ? 'Masquer les détails ▴' : 'Voir les détails ▾'}
            </button>
          </>
        )}
        {(projet.technos ?? []).length > 0 && (
          <div className="puces">{projet.technos.map((nom, index) => <Techno key={`${nom}-${index}`} nom={nom} petite />)}</div>
        )}
        {(lienDemo || lienCode) && (
          <div className="liens-projet">
            {lienDemo && <a className="lien-demo" href={lienDemo} target="_blank" rel="noopener noreferrer">Voir la démo ↗</a>}
            {lienCode && <a className="lien-code" href={lienCode} target="_blank" rel="noopener noreferrer">{libelleCode}</a>}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default function Projets({ projets }) {
  // Les filtres viennent des groupes valides réellement utilisés par les projets (sans chaîne vide ni doublon 'Tous')
  const groupesUniques = [...new Set(projets.map((projet) => projet.groupe?.trim()).filter((g) => g && g !== 'Tous'))]
  const groupes = ['Tous', ...groupesUniques]
  const [groupeChoisi, setGroupeChoisi] = useState('Tous')
  const [voirToutMobile, setVoirToutMobile] = useState(false)
  const filtreActif = groupes.includes(groupeChoisi) ? groupeChoisi : 'Tous'
  const projetsAffiches = projets.filter((projet) => filtreActif === 'Tous' || projet.groupe?.trim() === filtreActif)
  const limiterSurMobile = filtreActif === 'Tous' && projetsAffiches.length > LIMITE_MOBILE

  return (
    <section id="projets">
      <Titre morceaux={[['Des idées devenues ', false], ['applications.', true]]} />
      {groupesUniques.length > 1 && (
        <div className="filtres">
          {groupes.map((groupe) => (
            <motion.button
              type="button"
              key={groupe}
              whileTap={{ scale: 0.94 }}
              className={groupe === filtreActif ? 'bouton plein' : 'bouton'}
              aria-pressed={groupe === filtreActif}
              onClick={() => setGroupeChoisi(groupe)}
            >
              {groupe}
            </motion.button>
          ))}
        </div>
      )}
      <div className="grille-projets">
        <AnimatePresence mode="popLayout">
          {projetsAffiches.map((projet, rang) => {
            const indexGroupe = groupesUniques.indexOf(projet.groupe?.trim())
            const styleGroupe = STYLES_GROUPES[(indexGroupe >= 0 ? indexGroupe : 0) % STYLES_GROUPES.length]
            const classes = [
              projet.vedette ? 'large' : '',
              limiterSurMobile && !voirToutMobile && rang >= LIMITE_MOBILE ? 'cache-mobile' : '',
            ].filter(Boolean).join(' ')
            return (
              <motion.div layout key={projet._id ?? projet.nom} className={classes}
                initial={{ opacity: 0, scale: 0.92, y: 36 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} whileHover={{ y: -8 }} viewport={{ once: true, amount: 0.12 }} exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, delay: (rang % 3) * 0.1, ease: [0.22, 1, 0.36, 1], layout: { duration: 0.4, delay: 0 } }}>
                <Carte
                  projet={projet}
                  numero={String(projets.indexOf(projet) + 1).padStart(2, '0')}
                  styleGroupe={styleGroupe}
                />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
      {limiterSurMobile && (
        <div className="voir-plus-mobile">
          <button
            type="button"
            className="bouton"
            onClick={() => setVoirToutMobile((tout) => !tout)}
          >
            {voirToutMobile
              ? 'Afficher moins de projets'
              : `Voir les ${projetsAffiches.length - LIMITE_MOBILE} autres projets`}
          </button>
        </div>
      )}
    </section>
  )
}
