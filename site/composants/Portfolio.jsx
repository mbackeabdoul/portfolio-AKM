'use client'

import { MotionConfig, motion, useScroll } from 'motion/react'
import Apparition from './Apparition'
import Navigation from './Navigation'
import Accueil from './Accueil'
import Compteur from './Compteur'
import Frise from './Frise'
import Competences from './Competences'
import Projets from './Projets'
import Contact from './Contact'
import RetourHaut from './RetourHaut'
import Titre from './Titre'
import PhotoParallaxe from './PhotoParallaxe'

// Construit la liste des coordonnées : une ligne n'apparaît que si l'information est remplie
function listerCoordonnees(profil) {
  const coordonnees = []
  if (profil.email) coordonnees.push(['E-mail', profil.email, 'mailto:' + profil.email])
  if (profil.telephone) coordonnees.push(['Téléphone', profil.telephone, 'tel:+221' + profil.telephone.replaceAll(' ', '')])
  if (profil.github) coordonnees.push(['GitHub', profil.github.replace(/^https?:\/\/(www\.)?github\.com\//, ''), profil.github])
  if (profil.linkedin) coordonnees.push(['LinkedIn', profil.nom, profil.linkedin])
  if (profil.cv) coordonnees.push(['CV', 'Télécharger (PDF)', profil.cv])
  return coordonnees
}

export default function Portfolio({ contenu }) {
  const { profil, projets, competences, parcours } = contenu
  const { scrollYProgress } = useScroll()
  const coordonnees = listerCoordonnees(profil)

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="chemin" style={{ scaleX: scrollYProgress }} />
      <Navigation cv={profil.cv} />
      <Accueil profil={profil} />

      <section id="apropos">
        <div className="deux">
          <Apparition direction="gauche"><PhotoParallaxe src={profil.photoBureau || '/img/bureau.jpg'} alt="Un ordinateur portable sur un bureau" /></Apparition>
          <Apparition direction="droite" delay={0.15}>
            <Titre morceaux={[['Curieux, patient, ', false], ['tenace.', true]]} />
            {profil.aProposAccroche && <p className="accroche">{profil.aProposAccroche}</p>}
            <p>{profil.aPropos}</p>
            <div className="chiffres">
              <p><Compteur valeur={projets.length} />projets</p>
              <p><Compteur valeur={profil.stages} />stages</p>
              <p><Compteur valeur={profil.formations} />formations</p>
            </div>
          </Apparition>
        </div>
        <Apparition><h3 className="titre-frise">Mon parcours</h3></Apparition>
        <Frise parcours={parcours} />
      </section>

      <Competences competences={competences} />
      <Projets projets={projets} />

      <footer id="contact">
        <div className="contact-grille">
          <div>
            <Titre morceaux={[['Une idée à ', false], ['\n', false], ['construire ', false], ['ensemble ?', true]]} />
            <p className="gris">{profil.contactTexte}</p>
            <ul className="coordonnees">
              {coordonnees.map(([nom, valeur, adresse], rang) => (
                <motion.li key={nom} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.6, delay: rang * 0.08 }}>
                  <a href={adresse} {...(nom === 'CV' ? { download: 'CV-Abdoul-Khoudoss-Mbacke.pdf' } : adresse.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span>{nom}</span><b>{valeur}</b><i>↗</i>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
          <Apparition direction="droite" className="formulaire-carte"><Contact /></Apparition>
        </div>
        <p className="pied">© {new Date().getFullYear()} {profil.nom} · Dakar, Sénégal</p>
      </footer>

      <RetourHaut />
    </MotionConfig>
  )
}
