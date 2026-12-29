'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import Titre from './Titre'
import Techno from './Techno'
import Visuel from './Visuel'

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

  return (
    <motion.article className="projet" style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} onMouseMove={incliner} onMouseLeave={() => { rx.set(0); ry.set(0) }}>
      <Visuel projet={projet} numero={numero} styleGroupe={styleGroupe} />
      <div className="projet-corps">
        <h3>{projet.nom}</h3>
        {projet.type && <p className="sous-titre">{projet.type}</p>}
        {projet.resume && <p className="resume">{projet.resume}</p>}
        {projet.points.length > 0 && <ul>{projet.points.map((point) => <li key={point}>{point}</li>)}</ul>}
        {projet.technos.length > 0 && (
          <div className="puces">{projet.technos.map((nom) => <Techno key={nom} nom={nom} petite />)}</div>
        )}
        {(projet.lien || projet.code) && (
          <div className="liens-projet">
            {projet.lien && <a href={projet.lien} target="_blank" rel="noopener noreferrer">Voir la démo ↗</a>}
            {projet.code && <a href={projet.code} target="_blank" rel="noopener noreferrer">Code source ↗</a>}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default function Projets({ projets }) {
  // Les filtres viennent des groupes réellement utilisés par les projets
  const groupes = ['Tous', ...new Set(projets.map((projet) => projet.groupe))]
  const [groupeChoisi, setGroupeChoisi] = useState('Tous')
  const projetsAffiches = projets.filter((projet) => groupeChoisi === 'Tous' || projet.groupe === groupeChoisi)

  return (
    <section id="projets">
      <Titre morceaux={[['Des idées devenues ', false], ['applications.', true]]} />
      <div className="filtres">
        {groupes.map((groupe) => (
          <motion.button key={groupe} whileTap={{ scale: 0.92 }} className={groupe === groupeChoisi ? 'bouton plein' : 'bouton'} aria-pressed={groupe === groupeChoisi} onClick={() => setGroupeChoisi(groupe)}>{groupe}</motion.button>
        ))}
      </div>
      <div className="grille-projets">
        <AnimatePresence mode="popLayout">
          {projetsAffiches.map((projet, rang) => (
            <motion.div layout key={projet._id ?? projet.nom} className={projet.vedette ? 'large' : ''}
              initial={{ opacity: 0, scale: 0.9, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: (rang % 3) * 0.12, layout: { duration: 0.4, delay: 0 } }}>
              <Carte
                projet={projet}
                numero={String(projets.indexOf(projet) + 1).padStart(2, '0')}
                styleGroupe={STYLES_GROUPES[(groupes.indexOf(projet.groupe) - 1) % STYLES_GROUPES.length]}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
