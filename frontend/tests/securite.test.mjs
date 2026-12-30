import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { urlSure, urlAbsolueSure, lienTelephone, lienWhatsapp } from '../bibliotheque/liens.js'
import { optimiser } from '../bibliotheque/images.js'
import { appliquerEntetesBff, memeOrigine } from '../bibliotheque/securite-bff.js'

describe('Validation des URLs côté frontend (liens.js)', () => {
  it('accepte https:// et chemins relatifs autorisés uniquement', () => {
    assert.equal(urlSure('https://github.com/mbackeabdoul'), 'https://github.com/mbackeabdoul')
    assert.equal(urlSure('/cv.pdf', { autoriserCheminRelatif: true }), '/cv.pdf')
    assert.equal(urlSure('/cv.pdf', { autoriserCheminRelatif: false }), '')
  })

  it('rejette javascript:, http://, //evil, /\\evil et les URLs malformées', () => {
    assert.equal(urlSure('javascript:alert(1)', { autoriserCheminRelatif: true }), '')
    assert.equal(urlSure('http://exemple.com', { autoriserCheminRelatif: true }), '')
    assert.equal(urlSure('//evil.com/x', { autoriserCheminRelatif: true }), '')
    assert.equal(urlSure('/\\evil.com/x', { autoriserCheminRelatif: true }), '')
    assert.equal(urlSure('https://[invalide', { autoriserCheminRelatif: true }), '')
    assert.equal(urlSure(null, { autoriserCheminRelatif: true }), '')
  })

  it('urlAbsolueSure ne lève jamais d’exception même avec une entrée malformée', () => {
    assert.equal(
      urlAbsolueSure('https://[invalide', 'https://abdoulkhoudoss.netlify.app', '/img/moi.webp'),
      'https://abdoulkhoudoss.netlify.app/img/moi.webp',
    )
    assert.equal(
      urlAbsolueSure('/img/moi.webp', 'https://abdoulkhoudoss.netlify.app', '/img/moi.webp'),
      'https://abdoulkhoudoss.netlify.app/img/moi.webp',
    )
    assert.equal(
      urlAbsolueSure('https://res.cloudinary.com/demo/image/upload/v1/a.webp', 'https://abdoulkhoudoss.netlify.app'),
      'https://res.cloudinary.com/demo/image/upload/v1/a.webp',
    )
  })

  it('formate correctement les liens téléphone et WhatsApp', () => {
    assert.equal(lienTelephone('78 54 39 090'), 'tel:+221785439090')
    assert.equal(lienTelephone('+221 78 54 39 090'), 'tel:+221785439090')
    assert.equal(lienTelephone('00221-78-543-90-90'), 'tel:+221785439090')
    assert.equal(lienTelephone('abc'), '')
    assert.equal(lienWhatsapp('78 54 39 090'), 'https://wa.me/221785439090')
    assert.equal(
      lienWhatsapp('78 54 39 090', 'Bonjour !'),
      'https://wa.me/221785439090?text=Bonjour%20!',
    )
    assert.equal(lienWhatsapp(''), '')
  })
})

describe('Optimisation Cloudinary (images.js)', () => {
  it('optimise uniquement les vraies URLs https://res.cloudinary.com', () => {
    assert.equal(
      optimiser('https://res.cloudinary.com/demo/image/upload/v1/photo.jpg', 900),
      'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_900/v1/photo.jpg',
    )
    assert.equal(
      optimiser('https://evil.com/res.cloudinary.com/upload/photo.jpg', 900),
      'https://evil.com/res.cloudinary.com/upload/photo.jpg',
    )
    assert.equal(optimiser('/img/moi.webp', 900), '/img/moi.webp')
  })
})

describe('Sécurité BFF (securite-bff.js)', () => {
  const fausseRequete = (headersObj, url = 'https://abdoulkhoudoss.netlify.app/api/serveur/messages') => ({
    url,
    headers: new Headers(headersObj),
  })

  it('memeOrigine autorise la même origine et bloque les origines tierces (CSRF)', () => {
    assert.equal(memeOrigine(fausseRequete({ origin: 'https://abdoulkhoudoss.netlify.app', 'sec-fetch-site': 'same-origin' })), true)
    assert.equal(memeOrigine(fausseRequete({ host: 'localhost:3199', origin: 'http://localhost:3199' }, 'http://localhost:3199/api/connexion')), true)
    assert.equal(memeOrigine(fausseRequete({ origin: 'https://evil.example' })), false)
    assert.equal(memeOrigine(fausseRequete({ 'sec-fetch-site': 'cross-site' })), false)
    assert.equal(memeOrigine(fausseRequete({})), true)
  })

  it('appliquerEntetesBff transmet x-nf-client-connection-ip en priorité et x-bff-secret si défini', () => {
    const ancien = process.env.SECRET_BFF
    process.env.SECRET_BFF = 'secret-test-bff'
    try {
      const entetes = new Headers()
      appliquerEntetesBff(
        entetes,
        fausseRequete({
          'x-nf-client-connection-ip': '203.0.113.10',
          'x-forwarded-for': '198.51.100.1, 10.0.0.1',
        }),
      )
      assert.equal(entetes.get('x-bff-secret'), 'secret-test-bff')
      assert.equal(entetes.get('x-client-ip'), '203.0.113.10')
      assert.equal(entetes.get('x-forwarded-for'), '198.51.100.1, 10.0.0.1')
    } finally {
      if (ancien === undefined) delete process.env.SECRET_BFF
      else process.env.SECRET_BFF = ancien
    }
  })
})
