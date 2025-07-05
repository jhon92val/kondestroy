"use client";

import { useI18n } from "./i18n-provider";
import { HomeContactForm } from "./home-contact-form";

export function HomeContactSection() {
  const { t } = useI18n();

  return (
    <section className="bg-background text-foreground w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Side: Text */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-8 bg-primary"></div>
                <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  {t('HomeContactSection.smallTitle')}
                </h3>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight uppercase">
                {t('HomeContactSection.mainTitle')}
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              {t('HomeContactSection.description')}
            </p>
            <p className="text-lg font-bold text-primary">
              {t('HomeContactSection.cta')}
            </p>
          </div>

          {/* Right Side: Form */}
          <div>
            <HomeContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
