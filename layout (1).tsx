import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Generador de Imágenes IA',
  description: 'Crea imágenes increíbles usando inteligencia artificial avanzada con FLUX 1.1 Pro',
  keywords: ['generador de imágenes', 'inteligencia artificial', 'IA', 'FLUX', 'arte digital'],
  authors: [{ name: 'AI Image Generator' }],
  creator: 'AI Image Generator',
  publisher: 'AI Image Generator',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: '/',
    siteName: 'Generador de Imágenes IA',
    title: 'Generador de Imágenes IA - Crea Arte Digital con IA',
    description: 'Transforma tus ideas en imágenes espectaculares usando tecnología de inteligencia artificial de última generación.',
    images: [
      {
        url: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c2f1c016-e94c-4e6e-bd36-1a85be3df42c.png',
        width: 1200,
        height: 630,
        alt: 'Generador de Imágenes IA - Crea arte digital con inteligencia artificial',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generador de Imágenes IA',
    description: 'Crea imágenes increíbles usando inteligencia artificial avanzada',
    images: ['https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c92989e1-5b41-496d-aa73-cd10a7356b9c.png'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#3b82f6',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
          {children}
        </div>
      </body>
    </html>
  )
}