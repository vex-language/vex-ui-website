import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import './globals.css';

const title = 'Vex UI · Native interfaces, written in Vex.';
const description =
  'Vex UI is the declarative UI framework for Vex. Describe your screen once and it draws real UIKit views on iOS and Android Views on Android.';

export const metadata: Metadata = {
  metadataBase: new URL('https://vex-ui-framework.web.app'),
  title,
  description,
  applicationName: 'Vex UI',
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Vex UI',
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Vex UI' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1220' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white font-sans text-ink antialiased dark:bg-night dark:text-slate-50">
        {children}
      </body>
    </html>
  );
}
