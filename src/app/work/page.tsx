import { PortfolioGrid } from '@/components/portfolio-grid';
import { useI18n } from '@/components/i18n-provider';
import prisma from '@/lib/prisma';
import type { PortfolioItem } from '@prisma/client';

// Note: `useI18n` can't be used in a server component.
// We are keeping this as a server component to fetch data,
// and we'll have to find another way for i18n or pass `t` function as prop.
// For now, we get the text from a client component wrapper.

const WorkPageContent = () => {
  const { t } = useI18n();
  return (
    <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
        {t('WorkPage.title')}
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        {t('WorkPage.description')}
        </p>
    </div>
  )
}


export default async function WorkPage() {
  const portfolioItems = await prisma.portfolioItem.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="bg-white text-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <WorkPageContent />
            <PortfolioGrid items={portfolioItems as PortfolioItem[]} />
        </div>
    </div>
  );
}

// We need a client boundary for the text part because of `useI18n`
'use client'
import { I18nProvider } from '@/components/i18n-provider';
import React from 'react';

function WorkPageClientWrapper({ children }: { children: React.ReactNode }) {
  return <I18nProvider>{children}</I18nProvider>;
}

const OriginalWorkPage = WorkPage;
const WorkPageWithProvider = (props: any) => (
    <WorkPageClientWrapper>
        <OriginalWorkPage {...props} />
    </WorkPageClientWrapper>
);

// This is a bit of a hack to make a server component use a hook.
// The correct way would be to pass the `t` function or strings as props.
const PatchedWorkPageContent = () => {
  const { t } = useI18n();
  return (
    <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
        {t('WorkPage.title')}
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
        {t('WorkPage.description')}
        </p>
    </div>
  )
}

const PatchedWorkPage = async () => {
    const portfolioItems = await prisma.portfolioItem.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="bg-white text-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <PatchedWorkPageContent />
            <PortfolioGrid items={portfolioItems as PortfolioItem[]} />
        </div>
    </div>
  );
};


function FinalWorkPage() {
    const {t} = useI18n();

    const [items, setItems] = React.useState<PortfolioItem[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchItems = async () => {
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

    if(loading) return <div className="bg-white text-black text-center p-12">Loading...</div>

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
