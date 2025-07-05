'use client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useI18n } from '@/components/i18n-provider';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <Select value={locale} onValueChange={(value) => setLocale(value as 'en' | 'es')}>
      <SelectTrigger className="w-auto border-0 bg-transparent text-muted-foreground hover:text-foreground focus:ring-0 focus:ring-offset-0 gap-1.5">
        <Globe className="h-4 w-4" />
        <SelectValue placeholder={t('LanguageSwitcher.label')} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="en">{t('LanguageSwitcher.en')}</SelectItem>
        <SelectItem value="es">{t('LanguageSwitcher.es')}</SelectItem>
      </SelectContent>
    </Select>
  );
}
