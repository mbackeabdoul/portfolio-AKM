'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { liens, urlSure } from '../bibliotheque/liens'
import { IconeWhatsapp } from './BoutonWhatsapp'

export default function Navigation({ cv, whatsapp }) {
  const [theme, setTheme] = useState('sombre')
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [sectionActive, setSectionActive] = useState('accueil')
  const lienCv = urlSure(cv, { autoriserCheminRelatif: true })

  // Reprend le thème choisi lors d'une visite précédente
  useEffect(() => {
    try {
      const themeEnregistre = localStorage.getItem('theme')
      if (themeEnregistre === 'clair' || themeEnregistre === 'sombre') setTheme(themeEnregistre)
    } catch {}
  }, [])

  function changerTheme() {
    const themeSuivant = theme === 'sombre' ? 'clair' : 'sombre'
    setTheme(themeSuivant)
    document.documentElement.dataset.theme = themeSuivant
    try {
      localStorage.setItem('theme', themeSuivant)
    } catch {}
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

  useEffect(() => {
    if (!menuOuvert) return
    function surTouche(e) {
      if (e.key === 'Escape') setMenuOuvert(false)
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [menuOuvert])

  return (
    <nav>
      <a className="logo" href="#accueil" aria-label="Retour à l'accueil">AKM<b>&gt;_</b></a>
      <div className={'liens' + (menuOuvert ? ' ouvert' : '')}>
        {liens.map(([id, nom]) => (
          <a key={id} href={'#' + id} onClick={() => setMenuOuvert(false)} aria-current={sectionActive === id ? 'true' : undefined}>
            {nom}
            {sectionActive === id && <motion.span layoutId="souligne" className="souligne" />}
          </a>
        ))}
        {(lienCv || whatsapp) && (
          <div className="actions-menu-mobile">
            {lienCv && (
              <a
                className="pilule cv-mobile"
                href={lienCv}
                download="CV-Abdoul-Khoudoss-Mbacke.pdf"
                onClick={() => setMenuOuvert(false)}
                {...(lienCv.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                Télécharger CV ↓
              </a>
            )}
            {whatsapp && (
              <a
                className="pilule whatsapp-menu-mobile"
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOuvert(false)}
              >
                <IconeWhatsapp taille={16} />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        )}
      </div>
      {lienCv && (
        <a
          className="pilule cv-desktop"
          href={lienCv}
          download="CV-Abdoul-Khoudoss-Mbacke.pdf"
          {...(lienCv.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          Télécharger CV ↓
        </a>
      )}
      <button
        type="button"
        className="pilule bouton-theme"
        onClick={changerTheme}
        aria-label={theme === 'sombre' ? 'Passer au thème clair' : 'Passer au thème sombre'}
      >
        <span>{theme === 'sombre' ? '☀' : '☾'}</span>
        <span className="theme-libelle">{theme === 'sombre' ? ' Clair' : ' Sombre'}</span>
      </button>
      <button
        type="button"
        className="pilule burger"
        aria-expanded={menuOuvert}
        aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
        onClick={() => setMenuOuvert(!menuOuvert)}
      >
        {menuOuvert ? '✕' : '☰'}
      </button>
    </nav>
  )
}
