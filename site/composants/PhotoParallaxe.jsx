'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

// Photo qui glisse doucement dans son cadre quand on fait défiler la page
function PhotoParallaxe({ src, alt, badge }) {
  const cadre = useRef(null)
  const { scrollYProgress } = useScroll({ target: cadre, offset: ['start end', 'end start'] })
  const decalage = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const zoom = useTransform(scrollYProgress, [0, 0.5, 1], [1.22, 1.14, 1.22])
  return (
    <motion.div className="cadre-apropos" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
      <div className="cadre-photo" ref={cadre}>
        <motion.img src={src} alt={alt} loading="lazy" style={{ y: decalage, scale: zoom }} />
      </div>
      {badge && (
        <motion.div
          className="badge-flottant"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="point-dispo" aria-hidden="true" />
          {badge}
        </motion.div>
      )}
    </motion.div>
  )
}

export default PhotoParallaxe
