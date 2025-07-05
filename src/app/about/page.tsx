"use client"
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ContactForm } from '@/components/contact-form';
import { useI18n } from '@/components/i18n-provider';

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary mb-4 uppercase">
              {t('AboutPage.title')}
            </h1>
            <p className="text-xl text-muted-foreground mt-2">
              {t('AboutPage.subtitle')}
            </p>
          </div>
          
          <div className="space-y-10 text-foreground/90 leading-relaxed text-lg">
            <div>
              <h2 className="text-2xl font-bold font-headline text-foreground mb-3 uppercase">{t('AboutPage.artistStatement')}</h2>
              <p>
                {t('AboutPage.artistStatementText')}
              </p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold font-headline text-foreground mb-3 uppercase">{t('AboutPage.biography')}</h2>
              <p>
                {t('AboutPage.biographyText')}
              </p>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-2 space-y-8">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-[3/4] relative">
                <Image
                  src="https://placehold.co/600x800.png"
                  alt="Headshot of Konde"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  data-ai-hint="artist portrait"
                />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl uppercase">{t('AboutPage.getInTouch')}</CardTitle>
              <CardDescription>{t('AboutPage.getInTouchDescription')}</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
