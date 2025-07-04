"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { portfolioData, PortfolioItem, PortfolioCategory } from '@/data/portfolio-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useI18n } from './i18n-provider';

const categories: PortfolioCategory[] = ['graphic design', 'photography', 'collage'];
const allCategories = ['all', ...categories] as const;
type FilterCategory = typeof allCategories[number];


export function PortfolioGrid() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const filteredData = useMemo(() => {
    if (filter === 'all') return portfolioData;
    return portfolioData.filter((item) => item.category === filter);
  }, [filter]);

  const getHint = (category: PortfolioCategory): string => {
    switch (category) {
      case 'graphic design': return 'abstract design';
      case 'photography': return 'urban landscape';
      case 'collage': return 'surreal art';
      default: return 'artwork';
    }
  }

  const categoryLabels: Record<FilterCategory, string> = {
    'all': t('PortfolioGrid.all'),
    'graphic design': t('PortfolioGrid.graphicDesign'),
    'photography': t('PortfolioGrid.photography'),
    'collage': t('PortfolioGrid.collage')
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-center flex-wrap gap-2">
        {allCategories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'default' : 'secondary'}
            onClick={() => setFilter(category)}
            className="capitalize transition-colors"
          >
            {categoryLabels[category]}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="cursor-pointer"
            onClick={() => setSelectedImage(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedImage(item) }}
            aria-label={t('PortfolioGrid.viewDetails', { title: item.title })}
          >
            <Card className="overflow-hidden group border-2 border-transparent hover:border-primary transition-all duration-300 h-full will-change-transform">
              <CardContent className="p-0 h-full">
                <div className="relative aspect-square h-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    data-ai-hint={getHint(item.category)}
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <h3 className="text-white text-2xl font-bold text-center font-headline">{item.title}</h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
        <DialogContent className="max-w-5xl w-[95vw] p-0 border-0 bg-transparent shadow-none">
          {selectedImage && (
            <div className="grid grid-cols-1 md:grid-cols-2 h-full max-h-[90vh]">
              <div className="relative w-full h-[50vh] md:h-auto md:max-h-[90vh]">
                <Image
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 95vw, 50vw"
                  data-ai-hint={getHint(selectedImage.category)}
                />
              </div>
              <div className="p-8 flex flex-col justify-center bg-secondary h-full">
                <DialogTitle className="text-3xl font-bold font-headline mb-2 text-primary">{selectedImage.title}</DialogTitle>
                <p className="text-sm uppercase text-muted-foreground mb-6 tracking-widest">{categoryLabels[selectedImage.category]}</p>
                <DialogDescription className="text-foreground/80 leading-relaxed">{selectedImage.description}</DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
