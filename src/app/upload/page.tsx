"use client"
import { KeywordSuggester } from '@/components/keyword-suggester';
import { useI18n } from '@/components/i18n-provider';

export default function UploadPage() {
  const { t } = useI18n();
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary uppercase">
          {t('UploadPage.title')}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          {t('UploadPage.description')}
        </p>
      </div>
      <div className="max-w-2xl mx-auto">
        <KeywordSuggester />
      </div>
    </div>
  );
}
