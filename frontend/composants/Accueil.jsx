'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import BandeauStack from './BandeauStack'
import { avecGras } from '../bibliotheque/gras'
import { optimiser } from '../bibliotheque/images'
import { urlSure } from '../bibliotheque/liens'

export default function Accueil({ profil }) {
  const x = useSpring(useMotionValue(0), { stiffness: 80 })
  const y = useSpring(useMotionValue(0), { stiffness: 80 })
  const xForme = useTransform(x, (valeur) => valeur * -1.6) // la forme bouge à l'opposé de la photo

  // La photo suit légèrement la souris
  function bouger(e) {
    x.set((e.clientX / window.innerWidth - 0.5) * 24)
    y.set((e.clientY / window.innerHeight - 0.5) * 16)
  }

  return (
    <header id="accueil" onMouseMove={bouger}>
      <div className="hero">
        <div className="hero-texte">
          <motion.p className="nom" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>{profil.nom}</motion.p>
          <motion.p className="etiquette" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            {profil.etiquette}
          </motion.p>
          <h1>
            {(profil.titre ?? []).map((ligne, rang) => (
              <motion.span key={`${ligne}-${rang}`} initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 + rang * 0.15 }}>
                {ligne}
              </motion.span>
            ))}
          </h1>
          <svg viewBox="0 0 400 20" className="trait" aria-hidden="true">
            <motion.path d="M4 12Q150 2 396 6M120 17Q230 9 330 13" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1 }} />
          </svg>
          <motion.p className="accroche" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
            {avecGras(profil.accroche)}
          </motion.p>
          <div className="boutons">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="bouton plein" href="#projets">Découvrir mes projets →</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="bouton" href="#apropos">À propos de moi ↓</motion.a>
          </div>
        </div>

        <div className="hero-image">
          <div className="ivoire" />
          <motion.div className="forme" style={{ x: xForme }} animate={{ rotate: [0, 6, 0], y: [0, -14, 0] }} transition={{ duration: 8, repeat: Infinity }} />
          <motion.img
            src={(() => {
              const photo = urlSure(profil.photoPortrait, { autoriserCheminRelatif: true })
              return photo ? optimiser(photo, 1000) : '/img/moi.webp'
            })()}
            alt={profil.nom}
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          />
          <p className="manuscrit">
            {(profil.mantra ?? []).map((mot, rang) => (
              <motion.span key={`${mot}-${rang}`} style={{ display: 'block' }} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + rang * 0.35 }}>{mot}</motion.span>
            ))}
          </p>
        </div>
      </div>

      <BandeauStack />
    </header>
  )
}
