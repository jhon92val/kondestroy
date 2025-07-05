"use client"

import { HeroCarousel } from '@/components/hero-carousel';
import { useI18n } from '@/components/i18n-provider';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { AboutSection } from '@/components/about-section';
import { FeaturedWorkCarousel } from '@/components/featured-work-carousel';
import { HomeContactSection } from '@/components/home-contact-section';
import { useEffect, useState } from 'react';
import { PortfolioItem } from '@prisma/client';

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
  <svg xmlns="http://www.w3.org/2000/svg" width="2500" height="1583" viewBox="0.5 94.187 511 323.626" {...props}>
    <path d="M206.729 238.87s48.358-3.59 48.358-60.297c0-56.711-39.563-84.387-89.678-84.387H.5v316.909h164.909s100.671 3.18 100.671-93.537c0 .001 4.389-78.688-59.351-78.688zm-53.19-88.357h11.87s22.416 0 22.416 32.973c0 32.969-13.183 37.749-28.136 37.749H73.161v-70.722h80.378zm7.21 204.257H73.161v-84.69h92.248s33.41-.438 33.41 43.522c0 37.068-24.954 40.888-38.07 41.168zm239.593-179.953c-121.873 0-121.765 121.766-121.765 121.766s-8.362 121.141 121.765 121.141c0 0 108.438 6.195 108.438-84.271h-55.768s1.86 34.068-50.81 34.068c0 0-55.777 3.738-55.777-55.135H510.64c0-.001 17.968-137.569-110.298-137.569zm-54.53 95.263s6.81-48.846 55.769-48.846c48.949 0 48.336 48.846 48.336 48.846H345.812zm117.096-118.199H332.159v-39.025h130.749v39.025z"/>
  </svg>
);

export default function Home() {
  const { t } = useI18n();
  const [featuredItems, setFeaturedItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/portfolio?limit=8');
        if (!res.ok) {
          throw new Error('Failed to fetch featured items');
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          setFeaturedItems(data);
        } else {
          setFeaturedItems([]);
          console.error("Featured items data is not an array:", data);
        }
      } catch (error) {
        console.error("Failed to fetch featured items:", error);
        setFeaturedItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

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
              <Link href="#" aria-label="WhatsApp" className="group h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 transition-colors hover:bg-primary hover:border-primary">
                <WhatsAppIcon className="h-5 w-5 fill-background transition-colors group-hover:fill-white" />
              </Link>
              <Link href="#" aria-label="Behance" className="group h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 transition-colors hover:bg-primary hover:border-primary">
                <BehanceIcon className="h-5 w-5 fill-background transition-colors group-hover:fill-white" />
              </Link>
              <Link href="#" aria-label="Instagram" className="group h-8 w-8 flex items-center justify-center rounded-full border border-background p-1 transition-colors hover:bg-primary hover:border-primary">
                <InstagramIcon className="h-5 w-5 fill-background transition-colors group-hover:fill-white" />
              </Link>
            </div>
          </div>
          <div className="mt-4 h-px w-full bg-background/50" />
        </div>
      </section>

      <AboutSection />

      <section className="bg-white mt-24 md:mt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          {loading ? <div>Loading...</div> : <FeaturedWorkCarousel items={featuredItems} />}
        </div>
      </section>

      <HomeContactSection />
    </div>
  );
}
