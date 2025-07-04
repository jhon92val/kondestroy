'use client';

import { useI18n } from '@/components/i18n-provider';
import { useEffect } from 'react';

export function HtmlLangUpdater() {
    const { locale, t } = useI18n();
    
    useEffect(() => {
        document.documentElement.lang = locale;
        document.title = t('Metadata.title');
    }, [locale, t]);

    return null;
}
