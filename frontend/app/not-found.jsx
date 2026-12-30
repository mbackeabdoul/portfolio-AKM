import Link from 'next/link'

export const metadata = {
  title: 'Page introuvable',
  robots: { index: false, follow: false },
}

export default function PageIntrouvable() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '32px 6%',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '520px' }}>
        <p className="etiquette">Erreur 404</p>
        <h2 style={{ marginBottom: '16px' }}>Page introuvable</h2>
        <p className="gris" style={{ marginBottom: '28px' }}>
          Cette adresse n’existe pas ou a été déplacée.
        </p>
        <Link href="/" className="bouton plein">
          Retour à l’accueil →
        </Link>
      </div>
    </main>
  )
}
