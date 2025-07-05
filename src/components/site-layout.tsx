'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PageTransition } from '@/components/page-transition';
import { Toaster } from '@/components/ui/toaster';
import { HtmlLangUpdater } from '@/components/html-lang-updater';

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <>
      <HtmlLangUpdater />
      <div className="flex flex-col min-h-screen">
        {!isAdminPage && <Header />}
        <main className="flex-grow">
          {isAdminPage ? children : <PageTransition>{children}</PageTransition>}
        </main>
        {!isAdminPage && <Footer />}
      </div>
      <Toaster />
    </>
  );
}
