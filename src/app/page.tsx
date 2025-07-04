"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';
import { ContactForm } from '@/components/contact-form';
import { Github, Twitter, Dribbble } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { t } = useI18n();

  return (
    <div className="space-y-24 md:space-y-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <HeroCarousel />
      </div>

      <section 
        className="bg-foreground text-background w-full py-16 sm:py-24"
        style={{ '--muted-foreground': '220 9% 46%' } as React.CSSProperties}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary">
                {t('AboutPage.getInTouch')}
              </h2>
              <p className="text-xl text-background/80">
                {t('AboutPage.getInTouchDescription')}
              </p>
              <div className="flex space-x-6 pt-4">
                <Link href="#" aria-label="Twitter" className="text-background/60 hover:text-primary transition-colors">
                  <Twitter className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="GitHub" className="text-background/60 hover:text-primary transition-colors">
                  <Github className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="Dribbble" className="text-background/60 hover:text-primary transition-colors">
                  <Dribbble className="h-8 w-8" />
                </Link>
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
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
