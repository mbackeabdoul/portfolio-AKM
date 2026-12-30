import 'reflect-metadata'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { ForbiddenException, NotFoundException, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { JwtService } from '@nestjs/jwt'
import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { estAdresseSure } from '../src/commun/validation'
import { GardeBff } from '../src/commun/garde-bff'
import { GardeJwt } from '../src/authentification/jwt.garde'
import { detecterTypeFichier } from '../src/televersement/televersement.service'
import { ModifierProfilDto } from '../src/profil/profil.dto'
import { CreerProjetDto } from '../src/projets/projet.dto'
import { CreerMessageDto } from '../src/messages/message.dto'
import { MessagesService } from '../src/messages/messages.service'

describe('Validation des URLs et DTOs', () => {
  it('accepte les URLs https valides et rejette les schémas dangereux ou malformés', () => {
    assert.equal(estAdresseSure('', false), true)
    assert.equal(estAdresseSure('https://github.com/mbackeabdoul', false), true)
    assert.equal(estAdresseSure('/cv.pdf', true), true)
    assert.equal(estAdresseSure('/cv.pdf', false), false)
    assert.equal(estAdresseSure('http://exemple.com', true), false)
    assert.equal(estAdresseSure('javascript:alert(1)', true), false)
    assert.equal(estAdresseSure('//evil.com/x', true), false)
    assert.equal(estAdresseSure('/\\evil.com/x', true), false)
    assert.equal(estAdresseSure('https://[invalide', true), false)
    assert.equal(estAdresseSure('https://exemple.com/a b', true), false)
  })

  it('valide ModifierProfilDto (URLs strictes, email, taille tableaux)', async () => {
    const valide = plainToInstance(ModifierProfilDto, {
      email: 'contact@exemple.sn',
      github: 'https://github.com/mbackeabdoul',
      cv: '/cv.pdf',
      titre: ['Ligne 1', 'Ligne 2'],
    })
    assert.equal((await validate(valide)).length, 0)

    const invalide = plainToInstance(ModifierProfilDto, {
      email: 'pas-un-email',
      github: '/chemin-local',
      photoPortrait: 'https://[invalide',
      titre: Array.from({ length: 12 }, (_, i) => `L${i}`),
    })
    const erreurs = await validate(invalide)
    const proprietes = erreurs.map((e) => e.property).sort()
    assert.deepEqual(proprietes, ['email', 'github', 'photoPortrait', 'titre'])
  })

  it('valide CreerProjetDto (ordre >= 0, liens https stricts)', async () => {
    const invalide = plainToInstance(CreerProjetDto, {
      nom: 'Test',
      lien: '/relatif-interdit',
      code: 'javascript:alert(1)',
      ordre: -1,
    })
    const erreurs = await validate(invalide)
    assert.deepEqual(erreurs.map((e) => e.property).sort(), ['code', 'lien', 'ordre'])
  })

  it('valide CreerMessageDto (_gotcha borné et trim actif)', async () => {
    const ok = plainToInstance(CreerMessageDto, {
      nom: '  Abdoul  ',
      email: '  test@exemple.sn  ',
      message: '  Bonjour  ',
      _gotcha: '',
    })
    assert.equal((await validate(ok)).length, 0)
    assert.equal(ok.nom, 'Abdoul')

    const tropLong = plainToInstance(CreerMessageDto, {
      nom: 'Test',
      email: 'test@exemple.sn',
      message: 'Bonjour',
      _gotcha: 'x'.repeat(201),
    })
    assert.equal((await validate(tropLong)).length, 1)
  })
})

describe('Détection des magic bytes (téléversement)', () => {
  it('reconnaît JPEG, PNG, GIF, WebP et PDF', () => {
    assert.equal(detecterTypeFichier(Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00])), 'jpeg')
    assert.equal(detecterTypeFichier(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), 'png')
    assert.equal(detecterTypeFichier(Buffer.from('GIF89a1234', 'ascii')), 'gif')
    assert.equal(detecterTypeFichier(Buffer.from('RIFF\x00\x00\x00\x00WEBP', 'latin1')), 'webp')
    assert.equal(detecterTypeFichier(Buffer.from('%PDF-1.7\n', 'ascii')), 'pdf')
  })

  it('rejette un SVG ou du texte brut déguisé', () => {
    assert.equal(detecterTypeFichier(Buffer.from('<svg onload="alert(1)"></svg>')), null)
    assert.equal(detecterTypeFichier(Buffer.from('bonjour')), null)
    assert.equal(detecterTypeFichier(Buffer.from([0x00, 0x01])), null)
  })
})

describe('GardeJwt', () => {
  const jwtService = new JwtService({ secret: '0123456789abcdef0123456789abcdef' })
  const garde = new GardeJwt(jwtService)
  const contexte = (authorization?: string) =>
    ({
      switchToHttp: () => ({ getRequest: () => ({ headers: authorization ? { authorization } : {} }) }),
    }) as any

  it('accepte un jeton HS256 administrateur valide', async () => {
    const jeton = await jwtService.signAsync({ sub: 'administrateur' }, { algorithm: 'HS256' })
    assert.equal(await garde.canActivate(contexte(`Bearer ${jeton}`)), true)
  })

  it('refuse un jeton avec un autre sujet ou absent', async () => {
    const mauvaisSub = await jwtService.signAsync({ sub: 'visiteur' }, { algorithm: 'HS256' })
    await assert.rejects(() => garde.canActivate(contexte(`Bearer ${mauvaisSub}`)), UnauthorizedException)
    await assert.rejects(() => garde.canActivate(contexte()), UnauthorizedException)
  })
})

describe('GardeBff', () => {
  const contexte = (path: string, secret?: string) => {
    const req: Record<string, any> = { method: 'GET', path, headers: secret ? { 'x-bff-secret': secret } : {} }
    return {
      req,
      ctx: { switchToHttp: () => ({ getRequest: () => req }) } as any,
    }
  }

  it('laisse passer quand SECRET_BFF n’est pas défini', () => {
    const garde = new GardeBff(new ConfigService({}))
    const { ctx } = contexte('/contenu')
    assert.equal(garde.canActivate(ctx), true)
  })

  it('exige x-bff-secret quand SECRET_BFF est défini (sauf /sante)', () => {
    const garde = new GardeBff(new ConfigService({ SECRET_BFF: 'secret-super-robuste-1234567890' }))
    assert.equal(garde.canActivate(contexte('/sante').ctx), true)
    assert.throws(() => garde.canActivate(contexte('/contenu').ctx), ForbiddenException)
    assert.throws(() => garde.canActivate(contexte('/contenu', 'mauvais').ctx), ForbiddenException)

    const valide = contexte('/contenu', 'secret-super-robuste-1234567890')
    assert.equal(garde.canActivate(valide.ctx), true)
    assert.equal(valide.req.bffAuthentifie, true)
  })
})

describe('MessagesService (honeypot et identifiants)', () => {
  it('ignore silencieusement les robots (_gotcha) et refuse les ObjectId invalides', async () => {
    let crees = 0
    const modeleFactice = {
      create: async () => {
        crees += 1
      },
      countDocuments: () => ({ exec: async () => 3 }),
    } as any
    const service = new MessagesService(modeleFactice)

    const bot = await service.recevoir({ nom: 'Bot', email: 'b@x.com', message: 'spam', _gotcha: 'rempli' })
    assert.deepEqual(bot, { envoye: true })
    assert.equal(crees, 0)

    const humain = await service.recevoir({ nom: 'Ali', email: 'ali@x.com', message: 'Salut', _gotcha: '' })
    assert.deepEqual(humain, { envoye: true })
    assert.equal(crees, 1)

    assert.deepEqual(await service.compterNonLus(), { nonLus: 3 })
    await assert.rejects(() => service.supprimer('id-invalide'), NotFoundException)
  })
})
