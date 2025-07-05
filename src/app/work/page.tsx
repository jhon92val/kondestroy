"use client"
import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';

export default function WorkPage() {
  const { t } = useI18n();
  return (
    <div className="bg-white text-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
                {t('WorkPage.title')}
                </h1>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                {t('WorkPage.description')}
                </p>
            </div>
            <PortfolioGrid />
        </div>
    </div>
  );
}
