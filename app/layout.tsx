import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

const title = 'Vex UI · Truly native apps. One codebase.';
const description =
  'Vex UI is an open-source framework for building iOS and Android apps from a single codebase, drawn with each platform\'s own widgets and compiled to machine code.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ui.vexlang.org'),
  title: { default: title, template: '%s · Vex UI' },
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
    <html lang="en" suppressHydrationWarning>
      <body className="bg-bg font-sans text-text antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
