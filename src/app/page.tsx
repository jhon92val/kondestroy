"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import { Instagram, MessageCircle } from 'lucide-react';

// Custom icon for WhatsApp
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);

// Custom icon for Behance
const BehanceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M17.34 2H6.66C4.08 2 2 4.08 2 6.66v10.68C2 19.92 4.08 22 6.66 22h10.68C19.92 22 22 19.92 22 17.34V6.66C22 4.08 19.92 2 17.34 2zM10.55 15.68h2.15c.95 0 1.5-.55 1.5-1.32s-.55-1.35-1.57-1.35h-2.08v2.67zm-.01-4.1h1.94c.82 0 1.3-.47 1.3-1.17s-.46-1.2-1.34-1.2h-1.9v2.37zm5.51 7.12c-1.17.15-2.88.1-4.2-.9V7.18h4.2c2.18 0 3.32 1.2 3.32 2.94 0 1.25-.72 2.25-1.94 2.68.8.35 1.63 1.15 1.63 2.3 0 1.8-1.3 3.18-3.01 3.18z"/>
    </svg>
);


export default function Home() {
  const { t } = useI18n();

  return (
    <div className="space-y-24 md:space-y-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <HeroCarousel />
      </div>

      <section 
        className="bg-foreground text-background w-full py-8 sm:py-12"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-4 w-4 fill-background" />
              <h2 className="font-bold tracking-widest text-xs uppercase">
                {t('AboutPage.getInTouch')}
              </h2>
            </div>
            
            <div className="flex items-center space-x-2">
              <Link href="#" aria-label="WhatsApp" className="h-8 w-8 flex items-center justify-center rounded-full border border-background hover:bg-background/10 transition-colors">
                <WhatsAppIcon className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Behance" className="h-8 w-8 flex items-center justify-center rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors">
                <BehanceIcon className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Instagram" className="h-8 w-8 flex items-center justify-center rounded-full border border-background hover:bg-background/10 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="mt-4 h-px w-full bg-background/50" />
        </div>
      </section>

      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">
                {t('HomePage.featuredWork')}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                {t('HomePage.featuredWorkDescription')}
            </p>
        </div>
        <PortfolioGrid />
      </section>
    </div>
  );
}
