'use client'

import { motion } from 'motion/react'
import Techno from './Techno'
import Titre from './Titre'

const grille = { cache: {}, visible: { transition: { staggerChildren: 0.12 } } }
const bloc = {
  cache: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.05, delayChildren: 0.25 } },
}

// Les blocs apparaissent l'un après l'autre, puis leurs technologies une à une
export default function Competences({ competences }) {
  return (
    <section id="competences">
      <Titre morceaux={[['Avec quoi ', false], ['je construis.', true]]} />
      <motion.div className="competences" variants={grille} initial="cache" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
        {competences.map((competence, rang) => (
          <motion.div key={competence._id ?? competence.categorie} className="comp" variants={bloc}>
            <div className="comp-tete">
              <h3>{competence.categorie}</h3>
              <span>{String(rang + 1).padStart(2, '0')}</span>
            </div>
            <div className="puces">
              {competence.technos.map((nom) => <Techno key={nom} nom={nom} />)}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
