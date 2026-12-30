import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { PageShell } from '@/components/site/page-shell'
import { StyleRegistry } from '@/components/style-registry'
import { AppThemeProvider } from '@/theme/app-theme-provider'
import { ThemeScript } from '@/theme/theme-script'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'with-emotion — Emotion in the Next.js App Router',
    template: '%s · with-emotion',
  },
  description:
    'A reference showcase of Emotion with the Next.js App Router, React 19 and TypeScript: SSR style extraction, typed design tokens, a flash-free light/dark theme and streaming.',
  openGraph: {
    type: 'website',
    siteName: 'with-emotion',
    title: 'with-emotion — Emotion in the Next.js App Router',
    description:
      'A reference showcase of Emotion with the Next.js App Router, React 19 and TypeScript.',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'with-emotion — Emotion in the Next.js App Router',
    description:
      'A reference showcase of Emotion with the Next.js App Router, React 19 and TypeScript.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf6ef' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1016' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <StyleRegistry>
          <AppThemeProvider>
            <PageShell>{children}</PageShell>
          </AppThemeProvider>
        </StyleRegistry>
      </body>
    </html>
  )
}
