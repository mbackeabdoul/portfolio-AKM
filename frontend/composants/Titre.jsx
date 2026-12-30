'use client'

import { Fragment } from 'react'
import { motion } from 'motion/react'

// Titre dont chaque mot monte de sous une ligne invisible.
// morceaux : [['texte ', false], ['en couleur.', true]] ; '\n' fait un retour à la ligne
function Titre({ morceaux }) {
  let rang = 0
  return (
    <h2 className="titre">
      {morceaux.map(([texte, accent], i) => (
        <span key={i} className={accent ? 'accent' : undefined}>
          {texte.split(' ').map((mot, j) => {
            if (mot === '') return null
            if (mot === '\n') return <br key={j} />
            rang += 1
            return (
              <Fragment key={j}>
                <span className="mot">
                  <motion.span className="mot-dedans" initial={{ y: '115%' }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ duration: 0.6, delay: rang * 0.08, ease: [0.22, 1, 0.36, 1] }}>{mot}</motion.span>
                </span>{' '}
              </Fragment>
            )
          })}
        </span>
      ))}
    </h2>
  )
}

export default Titre
