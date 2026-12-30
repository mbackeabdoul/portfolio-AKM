'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import Titre from './Titre'
import Techno from './Techno'
import Visuel from './Visuel'
import { urlSure } from '../bibliotheque/liens'

const STYLES_GROUPES = ['academy', 'stage', 'autre']

// Carte qui s'incline légèrement vers la souris
function Carte({ projet, numero, styleGroupe }) {
  const rx = useSpring(useMotionValue(0))
  const ry = useSpring(useMotionValue(0))

  function incliner(e) {
    const zone = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - zone.left) / zone.width - 0.5) * 6)
    rx.set(((e.clientY - zone.top) / zone.height - 0.5) * -6)
  }

  const lienDemo = urlSure(projet.lien, { autoriserCheminRelatif: false })
  const lienCode = urlSure(projet.code, { autoriserCheminRelatif: false })

  return (
    <motion.article className="projet" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} onMouseMove={incliner} onMouseLeave={() => { rx.set(0); ry.set(0) }}>
      <Visuel projet={projet} numero={numero} styleGroupe={styleGroupe} />
      <div className="projet-corps">
        <h3>{projet.nom}</h3>
        {projet.type && <p className="sous-titre">{projet.type}</p>}
        {projet.resume && <p className="resume">{projet.resume}</p>}
        {(projet.points ?? []).length > 0 && <ul>{projet.points.map((point, index) => <li key={`${point}-${index}`}>{point}</li>)}</ul>}
        {(projet.technos ?? []).length > 0 && (
          <div className="puces">{projet.technos.map((nom, index) => <Techno key={`${nom}-${index}`} nom={nom} petite />)}</div>
        )}
        {(lienDemo || lienCode) && (
          <div className="liens-projet">
            {lienDemo && <a href={lienDemo} target="_blank" rel="noopener noreferrer">Voir la démo ↗</a>}
            {lienCode && <a href={lienCode} target="_blank" rel="noopener noreferrer">Code source ↗</a>}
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
  const filtreActif = groupes.includes(groupeChoisi) ? groupeChoisi : 'Tous'
  const projetsAffiches = projets.filter((projet) => filtreActif === 'Tous' || projet.groupe?.trim() === filtreActif)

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
            return (
              <motion.div layout key={projet._id ?? projet.nom} className={projet.vedette ? 'large' : ''}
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
    </section>
  )
}
