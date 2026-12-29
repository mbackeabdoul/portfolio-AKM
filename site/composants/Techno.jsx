'use client'

import { motion } from 'motion/react'
import logos from '../bibliotheque/technologies.js'

const apparition = { cache: { opacity: 0, scale: 0.6 }, visible: { opacity: 1, scale: 1 } }

// Petite pastille : logo (s'il existe) + nom de la technologie
function Techno({ nom, petite }) {
  const logo = logos[nom]
  return (
    <motion.span className={petite ? 'puce petite' : 'puce'} variants={apparition} whileHover={{ y: -3 }}>
      {logo && <i style={{ background: logo[1], maskImage: `url(/tech/${logo[0]}.svg)`, WebkitMaskImage: `url(/tech/${logo[0]}.svg)` }} />}
      {nom}
    </motion.span>
  )
}

export default Techno
