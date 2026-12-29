'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { liens } from '../bibliotheque/liens'

export default function Navigation({ cv }) {
  const [theme, setTheme] = useState('sombre')
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [sectionActive, setSectionActive] = useState('accueil')

  // Reprend le thème choisi lors d'une visite précédente
  useEffect(() => {
    const themeEnregistre = localStorage.getItem('theme')
    if (themeEnregistre) setTheme(themeEnregistre)
  }, [])

  function changerTheme() {
    const themeSuivant = theme === 'sombre' ? 'clair' : 'sombre'
    setTheme(themeSuivant)
    document.documentElement.dataset.theme = themeSuivant
    localStorage.setItem('theme', themeSuivant)
  }

  // Repère la section visible pour souligner son lien dans le menu
  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => entrees.forEach((entree) => entree.isIntersecting && setSectionActive(entree.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    liens.forEach(([id]) => {
      const section = document.getElementById(id)
      if (section) observateur.observe(section)
    })
    return () => observateur.disconnect()
  }, [])

  return (
    <nav>
      <span className="logo">AKM<b>&gt;_</b></span>
      <div className={'liens' + (menuOuvert ? ' ouvert' : '')}>
        {liens.map(([id, nom]) => (
          <a key={id} href={'#' + id} onClick={() => setMenuOuvert(false)} aria-current={sectionActive === id ? 'true' : undefined}>
            {nom}
            {sectionActive === id && <motion.span layoutId="souligne" className="souligne" />}
          </a>
        ))}
      </div>
      {cv && <a className="pilule cv" href={cv} download="CV-Abdoul-Khoudoss-Mbacke.pdf">Télécharger CV ↓</a>}
      <button className="pilule" onClick={changerTheme}>{theme === 'sombre' ? '☀ Clair' : '☾ Sombre'}</button>
      <button className="pilule burger" aria-expanded={menuOuvert} aria-label="Ouvrir le menu" onClick={() => setMenuOuvert(!menuOuvert)}>
        {menuOuvert ? '✕' : '☰'}
      </button>
    </nav>
  )
}
