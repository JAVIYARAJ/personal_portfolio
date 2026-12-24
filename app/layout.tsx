import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { Bricolage_Grotesque } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { siteUrl } from '@/lib/site'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' })

export const viewport: Viewport = {
  themeColor: '#fff6e9',
  colorScheme: 'light',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Javiya Raj — Freelance Flutter & Android Developer in India',
  description:
    'Freelance Flutter and Android developer in India. 4+ years and 15+ production apps with Flutter, Kotlin and Jetpack Compose, plus React and Next.js web.',
  keywords: [
    'Mobile developer',
    'Android developer',
    'Flutter developer',
    'Kotlin developer',
    'Jetpack Compose',
    'Clean Architecture',
    'MVVM',
    'Dart developer',
    'cross-platform mobile developer',
    'Supabase',
    'BLoC',
    'mobile app development',
    'Javiya Raj',
  ],
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Javiya Raj — Freelance Flutter & Android Developer in India',
    description:
      '4+ years · 15+ production apps · Flutter & Native Android apps, plus web platforms with React and Next.js. Available for freelance.',
    url: siteUrl,
    siteName: 'Javiya Raj Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Javiya Raj — Senior Mobile Developer (Android & Flutter)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Javiya Raj — Freelance Flutter & Android Developer in India',
    description:
      '4+ years · 15+ production apps · Flutter, Native Android & web. Available for freelance.',
    creator: '@Rjcoding',
    images: ['/opengraph-image'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

// Tells search engines who this site is about.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Javiya Raj',
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Javiya Raj',
      alternateName: 'Raj Javiya',
      url: siteUrl,
      jobTitle: 'Senior Mobile Developer',
      description:
        'Senior Mobile Developer with 4+ years of experience architecting and shipping 15+ production-grade Native Android and Flutter apps.',
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      email: 'javiyaraj4@gmail.com',
      sameAs: ['https://github.com/JAVIYARAJ', 'https://linkedin.com/in/javiyaraj/', 'https://x.com/Rjcoding'],
      knowsAbout: [
        'Flutter',
        'Dart',
        'Kotlin',
        'Jetpack Compose',
        'Android SDK',
        'Clean Architecture',
        'MVVM',
        'BLoC',
        'Retrofit',
        'Room',
        'Supabase',
        'React',
        'Next.js',
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable}`}>
      <body className="overflow-x-hidden bg-background text-foreground antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ZC46FF98CN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZC46FF98CN');
          `}
        </Script>
      </body>
    </html>
  )
}
