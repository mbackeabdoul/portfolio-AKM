'use client'

import { useRef, useEffect } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// Chiffre qui monte de 0 jusqu'à sa valeur quand il devient visible
function Compteur({ valeur }) {
  const emplacement = useRef(null)
  const visible = useInView(emplacement, { once: true })
  const sansAnimation = useReducedMotion()

  const cible = Number(valeur) || 0

  useEffect(() => {
    if (!visible) return
    if (sansAnimation) {
      emplacement.current.textContent = cible
      return
    }
    const animation = animate(0, cible, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (courant) => { emplacement.current.textContent = Math.round(courant) }
    })
    return () => animation.stop()
  }, [visible, cible, sansAnimation])

  return <b ref={emplacement}>0</b>
}

export default Compteur
