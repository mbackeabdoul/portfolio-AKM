'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { liens, urlSure } from '../bibliotheque/liens'
import { IconeWhatsapp } from './BoutonWhatsapp'

function IconeNav({ nom }) {
  if (nom === 'apropos') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    )
  }
  if (nom === 'competences') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </svg>
    )
  }
  if (nom === 'projets') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

const raccourcisMobile = [
  ['apropos', 'Profil'],
  ['competences', 'Stack'],
  ['projets', 'Projets'],
  ['contact', 'Contact'],
]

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
    <>
      <nav>
        <a className="logo" href="#accueil" aria-label="Retour à l'accueil">AKM<b>&gt;_</b></a>
        <div className={'liens' + (menuOuvert ? ' ouvert' : '')}>
          {liens.map(([id, nom]) => (
            <a key={id} href={'#' + id} onClick={() => setMenuOuvert(false)} aria-current={sectionActive === id ? 'true' : undefined}>
              {nom}
              {sectionActive === id && <motion.span layoutId="souligne" className="souligne" />}
            </a>
          ))}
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
        {lienCv && (
          <a
            className="pilule cv-action"
            href={lienCv}
            download="CV-Abdoul-Khoudoss-Mbacke.pdf"
            {...(lienCv.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className="cv-libelle-long">Télécharger CV ↓</span>
            <span className="cv-libelle-court">CV ↓</span>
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

      {/* Barre d'accès rapide mobile : permet de trouver les essentiels en un geste */}
      <div className="nav-bas" role="navigation" aria-label="Accès rapide">
        {raccourcisMobile.map(([id, nom]) => (
          <a
            key={id}
            href={'#' + id}
            className={'nav-bas-item' + (sectionActive === id ? ' actif' : '')}
            aria-current={sectionActive === id ? 'true' : undefined}
          >
            <IconeNav nom={id} />
            <span>{nom}</span>
          </a>
        ))}
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-bas-item nav-bas-whatsapp"
            aria-label="Envoyer un message sur WhatsApp"
          >
            <IconeWhatsapp taille={18} />
            <span>WhatsApp</span>
          </a>
        )}
      </div>
    </>
  )
}
