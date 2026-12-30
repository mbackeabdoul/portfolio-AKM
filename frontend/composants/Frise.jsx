'use client'

import { motion } from 'motion/react'
import Apparition from './Apparition'

// Parcours en une ligne : le fil se trace, puis chaque étape apparaît
export default function Frise({ parcours }) {
  return (
    <div className="frise">
      <motion.div className="frise-fil" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.4, ease: 'easeOut' }} />
      {parcours.map((etape, rang) => (
        <Apparition key={etape._id ?? etape.titre} className="jalon" delay={rang * 0.12}>
          <span>{etape.date}</span>
          <h4>{etape.titre}</h4>
          <p>{etape.texte}</p>
        </Apparition>
      ))}
    </div>
  )
}
