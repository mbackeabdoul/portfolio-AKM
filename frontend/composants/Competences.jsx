'use client'

import { motion } from 'motion/react'
import Techno from './Techno'
import Titre from './Titre'

const grille = { cache: {}, visible: { transition: { staggerChildren: 0.1 } } }
const bloc = {
  cache: { opacity: 0, y: 44, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.04, delayChildren: 0.18 } },
}

// Les blocs apparaissent l'un après l'autre, puis leurs technologies une à une
export default function Competences({ competences }) {
  return (
    <section id="competences">
      <Titre morceaux={[['Avec quoi ', false], ['je construis.', true]]} />
      <motion.div className="competences" variants={grille} initial="cache" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
        {competences.map((competence, rang) => (
          <motion.div
            key={competence._id ?? competence.categorie}
            className="comp"
            variants={bloc}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <div className="comp-tete">
              <h3>{competence.categorie}</h3>
              <span>{String(rang + 1).padStart(2, '0')}</span>
            </div>
            <div className="puces">
              {competence.technos.map((nom, index) => <Techno key={`${nom}-${index}`} nom={nom} />)}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
