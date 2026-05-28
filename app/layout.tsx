import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const lato = Lato({ 
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Café Mainblick | Frühstück, Kaffee & Regionale Küche in Würzburg',
  description: 'Genießen Sie Frühstück, hausgemachte Kuchen und regionale Küche in entspannter Atmosphäre am Main. Café Mainblick - Ihr Lieblingsplatz in Würzburg.',
  keywords: ['Café', 'Würzburg', 'Frühstück', 'Kuchen', 'Regionale Küche', 'Mainfranken'],
}

export const viewport: Viewport = {
  themeColor: '#FAF4EA',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="bg-background">
      <body className={`${playfair.variable} ${lato.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
