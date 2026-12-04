import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { PORTFOLIO_DATA } from '@/lib/constants'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Suraj Sukhadev Mane | Full Stack Developer',
  description:
    'Full Stack Developer specializing in Angular, React, ASP.NET Core Web API, Node.js, SQL Server, MongoDB, and Agentic AI. Explore ARS-AUTOWORKS experience, projects, freelance services, and resume.',
  keywords: [
    'Suraj Sukhadev Mane',
    'Suraj Mane',
    'Software Developer',
    'Full Stack Developer',
    'Angular Developer',
    'React Developer',
    'ASP.NET Core Web API',
    'Node.js',
    'SQL Server',
    'MYSQL',
    'MongoDB',
    'CQRS',
    'MediatR',
    'Agentic AI',
    'Portfolio',
  ],
  authors: [{ name: PORTFOLIO_DATA.name }],
  creator: PORTFOLIO_DATA.name,
  openGraph: {
    title: 'Suraj Sukhadev Mane | Full Stack Developer',
    description:
      'Full Stack Developer experienced in Angular, Ionic, React, Node.js, ASP.NET Core Web API, SQL Server, and Agentic AI workflows.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suraj Sukhadev Mane | Full Stack Developer',
    description:
      'Full Stack Developer experienced in Angular, Ionic, React, Node.js, ASP.NET Core Web API, and SQL Server, MYSQL.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: '/SuRushiLogo.png', type: 'image/png' }],
    apple: '/SuRushiLogo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#090d16' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PORTFOLIO_DATA.name,
  jobTitle: PORTFOLIO_DATA.title,
  email: `mailto:${PORTFOLIO_DATA.email}`,
  telephone: PORTFOLIO_DATA.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Vashi, Sangli',
    addressRegion: 'Maharashtra',
    postalCode: '415401',
    addressCountry: 'IN',
  },
  sameAs: [PORTFOLIO_DATA.github, PORTFOLIO_DATA.linkedin],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'D Y Patil Agriculture & Technical University, Talsande, Kolhapur',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
