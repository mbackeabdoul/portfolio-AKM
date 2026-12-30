'use client'

import { motion } from 'motion/react'

const departs = { bas: { y: 55, scale: 0.96 }, gauche: { x: -65, scale: 0.97 }, droite: { x: 65, scale: 0.97 } }

// Fait apparaître son contenu quand il arrive à l'écran, depuis le bas, la gauche ou la droite
function Reveal({ children, delay = 0, className, direction = 'bas' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...departs[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
