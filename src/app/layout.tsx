import type {Metadata} from 'next';
import './globals.css';
import { I18nProvider } from '@/components/i18n-provider';
import { SiteLayout } from '@/components/site-layout';
import { SessionProvider } from 'next-auth/react';

export const metadata: Metadata = {
  title: 'Konde Portfolio',
  description: "Konde's graphic design, photography, and collage work.",
  icons: {
    icon: '/favicon.ico',
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=REM:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SessionProvider>
            <I18nProvider>
                <SiteLayout>{children}</SiteLayout>
            </I18nProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
