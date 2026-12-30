'use client'

import { motion } from 'motion/react'

const stack = [
  ['react', 'React', '#61dafb'], ['nextdotjs', 'Next.js', 'var(--texte)'], ['vuedotjs', 'Vue', '#42b883'],
  ['nodedotjs', 'Node.js', '#5fa04e'], ['express', 'Express', 'var(--texte)'], ['laravel', 'Laravel', '#ff2d20'],
  ['php', 'PHP', '#8892bf'], ['javascript', 'JavaScript', '#f7df1e'], ['tailwindcss', 'Tailwind', '#38bdf8'],
  ['flutter', 'Flutter', '#47c5fb'], ['dart', 'Dart', '#2bb7f6'], ['mongodb', 'MongoDB', '#47a248'],
  ['mysql', 'MySQL', '#5d9fc4'], ['postgresql', 'PostgreSQL', '#6d9fe0'], ['docker', 'Docker', '#2496ed'],
  ['git', 'Git', '#f05032'], ['github', 'GitHub', 'var(--texte)']
]

// Bandeau de technologies qui défile en boucle
function BandeauStack() {
  return (
    <div className="barre">
      <b>Mon stack :</b>
      <div className="defile">
        <motion.div className="rail" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}>
          {[...stack, ...stack].map(([fichier, nom, couleur], i) => (
            <motion.div key={i} className="tech" aria-hidden={i >= stack.length ? true : undefined} whileHover={{ y: -6, scale: 1.08 }}>
              <i style={{ background: couleur, maskImage: `url(/tech/${fichier}.svg)`, WebkitMaskImage: `url(/tech/${fichier}.svg)` }} />
              {nom}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default BandeauStack
