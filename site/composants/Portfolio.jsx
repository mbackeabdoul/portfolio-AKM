'use client'

import { MotionConfig, motion, useScroll } from 'motion/react'
import Apparition from './Apparition'
import Navigation from './Navigation'
import Accueil from './Accueil'
import Compteur from './Compteur'
import Competences from './Competences'
import Projets from './Projets'
import Contact from './Contact'
import RetourHaut from './RetourHaut'
import Titre from './Titre'
import PhotoParallaxe from './PhotoParallaxe'
import { optimiser } from '../bibliotheque/images'

// Formate un numéro pour tel: sans doubler l'indicatif +221
function lienTelephone(telephone) {
  const propre = telephone.replace(/[\s.-]/g, '')
  if (propre.startsWith('+')) return `tel:${propre}`
  if (propre.startsWith('00')) return `tel:+${propre.slice(2)}`
  if (propre.startsWith('221') && propre.length > 9) return `tel:+${propre}`
  return `tel:+221${propre}`
}

// Construit la liste des coordonnées : une ligne n'apparaît que si l'information est remplie
function listerCoordonnees(profil) {
  const coordonnees = []
  if (profil.email) coordonnees.push(['E-mail', profil.email, 'mailto:' + profil.email])
  if (profil.telephone) coordonnees.push(['Téléphone', profil.telephone, lienTelephone(profil.telephone)])
  if (profil.github) coordonnees.push(['GitHub', profil.github.replace(/^https?:\/\/(www\.)?github\.com\//, ''), profil.github])
  if (profil.linkedin) coordonnees.push(['LinkedIn', profil.nom, profil.linkedin])
  if (profil.cv) coordonnees.push(['CV', 'Télécharger (PDF)', profil.cv])
  return coordonnees
}

const REPERES_TRAJECTOIRE = [
  ['01', 'École coranique (Ndongo daara)', 'Patience, discipline et mémorisation rigoureuse : ne jamais lâcher avant de comprendre.'],
  ['02', 'Sciences islamiques', 'Méthode d’analyse, sens du détail et structuration de la pensée.'],
  ['03', 'Bakeli School · CP', 'Certificat Professionnel en développement web : premiers projets concrets.'],
  ['04', 'Volkeno & Oukhiri Digital', 'Deux stages en entreprise et télétravail sur des applications réelles.'],
  ['05', 'Sonatel Academy · P8', 'Formation intensive full stack web & mobile, architecture et travail d’équipe.'],
]

export default function Portfolio({ contenu }) {
  const { profil, projets, competences } = contenu
  const { scrollYProgress } = useScroll()
  const coordonnees = listerCoordonnees(profil)
  const photoPersonnelle = profil.photoBureau ? optimiser(profil.photoBureau, 1000) : ''

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="chemin" style={{ scaleX: scrollYProgress }} />
      <Navigation cv={profil.cv} />
      <Accueil profil={profil} />

      <section id="apropos">
        <div className="deux deux-apropos">
          <Apparition direction="gauche">
            <Titre morceaux={[['Curieux, patient, ', false], ['tenace.', true]]} />
            {profil.aProposAccroche && <p className="accroche">{profil.aProposAccroche}</p>}
            <p className="apropos-texte">{profil.aPropos}</p>
            <motion.p
              className="apropos-signature"
              initial={{ opacity: 0, x: -24, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, rotate: -1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              — {profil.nom}
            </motion.p>
            <div className="chiffres">
              {[
                [projets.length, 'projets'],
                [profil.stages, 'stages'],
                [profil.formations, 'formations'],
              ].map(([valeur, libelle], rang) => (
                <motion.p
                  key={libelle}
                  className="chiffre-carte"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, scale: 1.04 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.15 + rang * 0.1 }}
                >
                  <Compteur valeur={valeur} />
                  <span>{libelle}</span>
                </motion.p>
              ))}
            </div>
          </Apparition>
          <Apparition direction="droite" delay={0.18}>
            {photoPersonnelle ? (
              <PhotoParallaxe src={photoPersonnelle} alt={`Portrait de ${profil.nom}`} />
            ) : (
              <aside className="carte-trajectoire" aria-label="Trajectoire du daara au code">
                <div className="trajectoire-entete">
                  <span className="trajectoire-surtitre">Ce qui me différencie</span>
                  <h3>Du daara <em>au code.</em></h3>
                </div>
                <ol className="trajectoire-liste">
                  {REPERES_TRAJECTOIRE.map(([num, titre, detail], rang) => (
                    <motion.li
                      key={num}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, delay: rang * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="trajectoire-num">{num}</span>
                      <div>
                        <b>{titre}</b>
                        <p>{detail}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </aside>
            )}
          </Apparition>
        </div>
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
                  <a
                    href={adresse}
                    {...(nom === 'CV' ? { download: 'CV-Abdoul-Khoudoss-Mbacke.pdf' } : {})}
                    {...(adresse.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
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
