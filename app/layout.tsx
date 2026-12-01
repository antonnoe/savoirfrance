import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SavoirFrance — Nos recettes. Vos créations.',
  description: 'Concept de fonctionnalités intelligentes pour les TPE et PME. Composez, personnalisez et découvrez une intégration sans maintenance technique.',
  robots: { index: false, follow: false },
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
