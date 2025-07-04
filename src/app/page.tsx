"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';

export default function Home() {
  const { t } = useI18n();

  return (
    <div className="space-y-24 md:space-y-32">
      <HeroCarousel />
      <section>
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
