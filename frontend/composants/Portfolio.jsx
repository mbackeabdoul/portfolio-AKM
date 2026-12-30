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
import BoutonWhatsapp from './BoutonWhatsapp'
import Titre from './Titre'
import PhotoParallaxe from './PhotoParallaxe'
import { optimiser } from '../bibliotheque/images'
import { lienTelephone, lienWhatsapp, urlSure } from '../bibliotheque/liens'

// Construit la liste des coordonnées : une ligne n'apparaît que si l'information est remplie
function listerCoordonnees(profil, whatsapp) {
  const coordonnees = []
  const github = urlSure(profil.github, { autoriserCheminRelatif: false })
  const linkedin = urlSure(profil.linkedin, { autoriserCheminRelatif: false })
  const cv = urlSure(profil.cv, { autoriserCheminRelatif: true })
  const telephone = lienTelephone(profil.telephone)
  if (profil.email) coordonnees.push(['E-mail', profil.email, 'mailto:' + profil.email])
  if (whatsapp) coordonnees.push(['WhatsApp', 'Envoyer un message direct', whatsapp])
  if (telephone) coordonnees.push(['Téléphone', profil.telephone, telephone])
  if (github) coordonnees.push(['GitHub', github.replace(/^https?:\/\/(www\.)?github\.com\//, ''), github])
  if (linkedin) coordonnees.push(['LinkedIn', profil.nom, linkedin])
  if (cv) coordonnees.push(['CV', 'Télécharger (PDF)', cv])
  return coordonnees
}

export default function Portfolio({ contenu }) {
  const { profil, projets, competences } = contenu
  const { scrollYProgress } = useScroll()
  const messageWhatsapp = `Bonjour ${profil.nom || 'Abdoul Khoudoss'}, je vous contacte depuis votre portfolio.`
  const whatsapp = lienWhatsapp(profil.telephone, messageWhatsapp)
  const coordonnees = listerCoordonnees(profil, whatsapp)
  const bureauValide = urlSure(profil.photoBureau, { autoriserCheminRelatif: true })
  const photoPersonnelle = bureauValide ? optimiser(bureauValide, 1000) : ''

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="chemin" style={{ scaleX: scrollYProgress }} />
      <Navigation cv={profil.cv} whatsapp={whatsapp} />
      <Accueil profil={profil} />

      <main id="contenu">
      <section id="apropos">
        <div className="apropos-grille">
          <Apparition direction="gauche" className="apropos-principal">
            <Titre morceaux={[['Curieux, patient, ', false], ['tenace.', true]]} />
            {profil.aProposAccroche && <p className="accroche apropos-accroche">{profil.aProposAccroche}</p>}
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
          </Apparition>

          <Apparition direction="droite" delay={0.15} className="apropos-cote">
            {photoPersonnelle && <PhotoParallaxe src={photoPersonnelle} alt={`Portrait de ${profil.nom}`} />}
            <div className="chiffres-colonne">
              {[
                [projets.length, 'projets réalisés', 'Web, mobile & APIs en production'],
                [profil.stages, 'stages en entreprise', 'Volkeno & Oukhiri Digital'],
                [profil.formations, 'étapes clés', 'Certifié Bakeli, stages & Sonatel Academy P8'],
              ].map(([valeur, libelle, precision], rang) => (
                <motion.div
                  key={libelle}
                  className="chiffre-ligne"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ x: 6 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: 0.1 + rang * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Compteur valeur={valeur} />
                  <div>
                    <strong>{libelle}</strong>
                    <span>{precision}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Apparition>
        </div>
      </section>

      <Competences competences={competences} />
      <Projets projets={projets} />
      </main>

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

      <BoutonWhatsapp lien={whatsapp} />
      <RetourHaut />
    </MotionConfig>
  )
}
