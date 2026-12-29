'use client'

import { motion } from 'motion/react'

const boucle = { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }

// Illustration animée : on scanne un code, puis l'argent part vers le destinataire
function Transfert() {
  return (
    <div className="transfert" aria-hidden="true">
      <div className="scan">
        <div className="qr" />
        <motion.div className="rayon" animate={{ top: ['8%', '90%', '8%'] }} transition={boucle} />
        <small>Scanner</small>
      </div>
      <div className="trajet">
        <motion.span animate={{ left: ['0%', '85%'], opacity: [0, 1, 1, 0] }} transition={boucle}>F CFA</motion.span>
      </div>
      <motion.div className="recu" animate={{ scale: [1, 1, 1.25, 1] }} transition={boucle}>✓</motion.div>
    </div>
  )
}

export default Transfert
