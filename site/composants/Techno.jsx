'use client'

import { motion } from 'motion/react'
import logos from '../bibliotheque/technologies.js'

const apparition = { cache: { opacity: 0, scale: 0.6 }, visible: { opacity: 1, scale: 1 } }

// Petite pastille : logo (s'il existe) ou point d'accent + nom de la technologie
function Techno({ nom, petite }) {
  const logo = logos[nom]
  const classes = ['puce', petite ? 'petite' : '', !logo ? 'sans-logo' : ''].filter(Boolean).join(' ')
  return (
    <motion.span className={classes} variants={apparition} whileHover={{ y: -4, scale: 1.06 }} transition={{ type: 'spring', stiffness: 420, damping: 18 }}>
      {logo ? (
        <i aria-hidden="true" style={{ background: logo[1], maskImage: `url(/tech/${logo[0]}.svg)`, WebkitMaskImage: `url(/tech/${logo[0]}.svg)` }} />
      ) : (
        <span className="puce-point" aria-hidden="true" />
      )}
      {nom}
    </motion.span>
  )
}

export default Techno
