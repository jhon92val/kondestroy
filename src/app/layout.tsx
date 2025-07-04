import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PageTransition } from '@/components/page-transition';
import { I18nProvider } from '@/components/i18n-provider';
import { HtmlLangUpdater } from '@/components/html-lang-updater';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Konde Portfolio',
  description: "Konde's graphic design, photography, and collage work.",
};

function LayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HtmlLangUpdater />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
      <Toaster />
    </>
  );
}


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
        <Suspense>
          <I18nProvider>
            <LayoutContent>{children}</LayoutContent>
          </I18nProvider>
        </Suspense>
      </body>
    </html>
  );
}
