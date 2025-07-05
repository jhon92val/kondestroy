"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { AboutSection } from '@/components/about-section';
import { FeaturedWorkCarousel } from '@/components/featured-work-carousel';
import { HomeContactSection } from '@/components/home-contact-section';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.888-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.356 2.175 8.735 2.163 12 2.163m0-2.163C8.741 0 8.333.014 7.053.072c-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z"/>
  </svg>
);

const BehanceIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M8.438 13.875h3.062c1.75 0 2.5-1 2.5-2.375s-.75-2.375-2.5-2.375H8.438v4.75zM15.5 7h3.875v1.5H15.5V7zm-1.188 8.625c2.5 0 4.062-1.375 4.062-3.875s-1.563-3.875-4.063-3.875h-3.437v7.75h3.438zM3 3v18h18V3H3zm13.125 15.375h-4.25c-3.563 0-5.25-2.125-5.25-5.375s1.688-5.375 5.25-5.375h4.25v2.25h-4.063c-2.125 0-3 1.25-3 3.125s.875 3.125 3 3.125h4.063v2.25z"/>
  </svg>
);

export default function Home() {
  const { t } = useI18n();

  return (
    <div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16">
        <HeroCarousel />
      </div>

      <section 
        className="bg-foreground text-background w-full py-8 sm:py-12 mt-24 md:mt-32"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-4 w-4 fill-background" />
              <h2 className="font-bold tracking-widest text-md uppercase">
                {t('AboutPage.getInTouch')}
              </h2>
            </div>
            
            <div className="flex items-center space-x-2">
              <Link href="#" aria-label="WhatsApp" className="group h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 transition-colors hover:border-primary">
                <WhatsAppIcon className="h-5 w-5 fill-background transition-colors group-hover:fill-primary" />
              </Link>
              <Link href="#" aria-label="Behance" className="group h-8 w-8 flex items-center justify-center rounded-full border border-primary bg-primary p-1 transition-colors">
                <BehanceIcon className="h-5 w-5 fill-background transition-colors" />
              </Link>
              <Link href="#" aria-label="Instagram" className="group h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 transition-colors hover:border-primary">
                <InstagramIcon className="h-5 w-5 fill-background transition-colors group-hover:fill-primary" />
              </Link>
            </div>
          </div>
          <div className="mt-4 h-px w-full bg-background/50" />
        </div>
      </section>

      <AboutSection />

      <section className="bg-white mt-24 md:mt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <FeaturedWorkCarousel />
        </div>
      </section>

      <HomeContactSection />
    </div>
  );
}
