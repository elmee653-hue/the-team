import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Team — Multimedia para iglesias',
  description: 'Plantillas, vídeos y fondos diseñados para ministerios. Desde 9€/mes.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
