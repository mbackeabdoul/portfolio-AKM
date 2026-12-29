'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

// Photo qui glisse doucement dans son cadre quand on fait défiler la page
function PhotoParallaxe({ src, alt }) {
  const cadre = useRef(null)
  const { scrollYProgress } = useScroll({ target: cadre, offset: ['start end', 'end start'] })
  const decalage = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  return (
    <div className="cadre-photo" ref={cadre}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y: decalage, scale: 1.2 }} />
    </div>
  )
}

export default PhotoParallaxe
