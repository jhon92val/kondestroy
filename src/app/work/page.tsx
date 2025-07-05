'use client';

import React from 'react';
import type { PortfolioItem } from '@prisma/client';
import { useI18n } from '@/components/i18n-provider';
import { PortfolioGrid } from '@/components/portfolio-grid';

export default function WorkPage() {
    const {t} = useI18n();

    const [items, setItems] = React.useState<PortfolioItem[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchItems = async () => {
            setLoading(true);
            try {
                const res = await fetch('/api/portfolio');
                if (!res.ok) {
                    throw new Error('Failed to fetch portfolio items');
                }
                const data = await res.json();
                if (Array.isArray(data)) {
                    setItems(data);
                } else {
                    setItems([]);
                    console.error("Portfolio items data is not an array:", data);
                }
            } catch (error) {
                console.error("Failed to fetch portfolio items:", error);
                setItems([]);
            } finally {
                setLoading(false);
            }
        }
        fetchItems();
    }, []);

    if(loading) {
      return (
        <div className="bg-white text-black text-center p-12">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
                {t('WorkPage.title')}
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                {t('WorkPage.description')}
            </p>
            <div className="mt-12">Loading...</div>
        </div>
      )
    }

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
                <PortfolioGrid items={items} />
            </div>
        </div>
    )
}
