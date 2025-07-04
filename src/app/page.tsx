"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';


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
              <Link href="#" aria-label="WhatsApp" className="h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 hover:bg-background/10 transition-colors">
                <Image src="/whatsapp.png" alt="WhatsApp" width={24} height={24} />
              </Link>
              <Link href="#" aria-label="Behance" className="h-8 w-8 flex items-center justify-center rounded-full border border-primary p-1 text-primary hover:bg-primary/10 transition-colors">
                 <Image src="/behance.png" alt="Behance" width={24} height={24} />
              </Link>
              <Link href="#" aria-label="Instagram" className="h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 hover:bg-background/10 transition-colors">
                <Image src="/instagram.png" alt="Instagram" width={24} height={24} />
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
