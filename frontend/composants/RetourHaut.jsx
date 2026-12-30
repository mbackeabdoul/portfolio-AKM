'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react'

// Bouton rond qui apparaît quand on a bien descendu la page
function RetourHaut() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  useMotionValueEvent(scrollY, 'change', (position) => setVisible(position > 600))

  return (
    <AnimatePresence>
      {visible && (
        <motion.a href="#accueil" className="haut" aria-label="Retour en haut de la page"
          initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} whileHover={{ y: -5 }}>
          ↑
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default RetourHaut
