'use client'

import { motion } from 'motion/react'

const departs = { bas: { y: 50 }, gauche: { x: -60 }, droite: { x: 60 } }

// Fait apparaître son contenu quand il arrive à l'écran, depuis le bas, la gauche ou la droite
function Reveal({ children, delay = 0, className, direction = 'bas' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...departs[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: delay }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
