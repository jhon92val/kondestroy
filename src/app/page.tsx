"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';
import { ContactForm } from '@/components/contact-form';
import { Instagram } from 'lucide-react';
import Link from 'next/link';

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.523-5.587-1.474l-6.167 1.687a.75.75 0 0 1-.948-.947zM6.541 6.599c.14-.38.297-.393.429-.406.126-.013.297-.013.429-.013.168 0 .363.013.529.066.213.066.493.266 1.026 1.266.627 1.133.927 1.48.993 1.586.066.106.12.186.12.293s.013.253-.027.386c-.04.133-.12.213-.253.346-.12.133-.266.28-.386.386-.16.173-.28.28-.213.48.067.186.347.64.733 1.093.573.667 1.04 1.013 1.347 1.187.293.16.513.133.68.027.187-.12.427-.507.573-.68.12-.133.24-.133.387-.08.133.053.88.413 1.04.48.16.067.28.107.32.16.04.053.013.267-.147.533-.16.28-.96.913-1.333 1.133s-.72.24-1.053.147c-.32-.093-.68-.186-1.44-.453-1.053-.373-1.84-1.027-2.613-1.8-.893-.88-1.387-1.947-1.573-2.253-.187-.306-.387-.453-.387-.733s.027-.4.093-.52c.067-.133.16-.173.253-.253.12-.093.227-.187.293-.24.08-.066.133-.106.173-.173.04-.067.013-.147-.013-.213-.027-.067-.293-.68-.4-.933-.107-.253-.213-.427-.32-.48-.12-.053-.267-.04-.387-.04z"/>
  </svg>
);

const BehanceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M8.224 13.625h4.053c.018.425.027.832.027 1.222 0 2.217-1.467 3.65-3.993 3.65-2.58 0-4.26-1.57-4.26-4.133 0-2.527 1.716-4.134 4.26-4.134.982 0 1.9.312 2.58.92L12.4 9.12c-.54-.452-1.22-.75-2.144-.75-1.54 0-2.733 1.05-2.733 2.62 0 1.57 1.157 2.62 2.742 2.62.964 0 1.638-.452 1.95-1.018H8.224v-1.97zM15.233 11.1h3.45v1.637h-3.45V11.1zm.227-2.798h3.223v-2.02h-3.223v2.02zm.236 7.614h3.223v-5.26h-3.223v5.26zM15.46 6.28h-2.126V4.256h5.45v2.024h-3.324z"/>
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
                <Link href="#" aria-label="WhatsApp" className="text-background/60 hover:text-primary transition-colors">
                  <WhatsappIcon className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="Instagram" className="text-background/60 hover:text-primary transition-colors">
                  <Instagram className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="Behance" className="text-background/60 hover:text-primary transition-colors">
                  <BehanceIcon className="h-8 w-8" />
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
