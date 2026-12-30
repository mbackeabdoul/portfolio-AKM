import { hash } from 'bcryptjs'

const motDePasse = process.argv[2]

if (!motDePasse || motDePasse.length < 10) {
  console.error('Usage : npm run mot-de-passe -- "votre mot de passe (10 caractères minimum)"')
  process.exit(1)
}

hash(motDePasse, 12).then((empreinte) => {
  console.log('\nCollez cette ligne dans le fichier backend/.env :\n')
  console.log(`ADMIN_MOT_DE_PASSE_HASH='${empreinte}'\n`)
})
