
"use client";

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useI18n } from './i18n-provider';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import type { PortfolioItem } from '@/lib/db/types';

type PortfolioCategory = 'graphic design' | 'photography' | 'collage';
const mainCategories: ('all' | PortfolioCategory)[] = ['all', 'graphic design', 'photography', 'collage'];

type ImageInfo = { imageUrl: string, width: number, height: number };

export function FeaturedWorkCarousel({ items }: { items: PortfolioItem[] }) {
  const { t } = useI18n();
  const [activeCategory, setActiveCategory] = useState<'all' | PortfolioCategory>('all');
  const [activeSubcategory, setActiveSubcategory] = useState<string | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (carouselApi) {
      const timer = setTimeout(() => {
        carouselApi.reInit();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [carouselApi, selectedItem]);

  const categoryLabels: Record<'all' | PortfolioCategory, string> = {
    'all': t('PortfolioGrid.all'),
    'graphic design': t('PortfolioGrid.graphicDesign'),
    'photography': t('PortfolioGrid.photography'),
    'collage': t('PortfolioGrid.collage')
  };

  const subcategories = useMemo(() => {
    if (activeCategory !== 'graphic design') return [];
    const categoryItems = items.filter(item => item.category === activeCategory);
    const subs = new Set(categoryItems.map(item => item.subcategory).filter(Boolean) as string[]);
    return ['all', ...Array.from(subs)];
  }, [activeCategory, items]);

  const filteredItems = useMemo(() => {
    let filtered = items;
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.category === activeCategory);
    }
    if (subcategories.length > 0 && activeSubcategory !== 'all') {
      filtered = filtered.filter(item => item.subcategory === activeSubcategory);
    }
    return filtered;
  }, [activeCategory, activeSubcategory, subcategories, items]);

  const handleCategoryChange = (category: 'all' | PortfolioCategory) => {
    setActiveCategory(category);
    setActiveSubcategory('all');
  };

  const getSectionTitle = () => {
    if (activeCategory === 'all') {
      return t('HomePage.featuredWork');
    }
    return categoryLabels[activeCategory];
  };

  const getHint = (category: string): string => {
    switch (category) {
      case 'graphic design': return 'abstract design';
      case 'photography': return 'urban landscape';
      case 'collage': return 'surreal art';
      default: return 'artwork';
    }
  };

  const selectedItemImages = useMemo((): ImageInfo[] => {
    if (!selectedItem) return [];
    try {
      return JSON.parse(selectedItem.imageUrls);
    } catch (e) {
      console.error("Failed to parse imageUrls for dialog", e);
      return [];
    }
  }, [selectedItem]);


  return (
    <>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase text-gray-900">
            {getSectionTitle()}
          </h2>
          <div className="hidden md:flex items-center space-x-1">
            {mainCategories.map(cat => (
              <Button
                key={cat}
                variant="ghost"
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  'uppercase text-gray-500 relative rounded-none',
                  activeCategory === cat && 'text-primary',
                  'hover:bg-gray-900 hover:text-white'
                )}
              >
                {categoryLabels[cat]}
                {activeCategory === cat && (
                    <motion.div
                      className="absolute bottom-1 left-2 right-2 h-0.5 bg-primary"
                      layoutId="category-underline"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
              </Button>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {subcategories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex justify-start items-center space-x-2 overflow-x-auto"
            >
              {subcategories.map(sub => (
                <Button
                  key={sub}
                  variant={activeSubcategory === sub ? 'default' : 'secondary'}
                  size="sm"
                  onClick={() => setActiveSubcategory(sub)}
                  className="uppercase whitespace-nowrap"
                >
                  {sub === 'all' ? t('PortfolioGrid.all') : sub}
                </Button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        <Carousel
          opts={{
            align: "start",
            loop: filteredItems.length > 3,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {filteredItems.map((item) => {
               let coverImage: ImageInfo | null = null;
               try {
                 const images = JSON.parse(item.imageUrls);
                 if (Array.isArray(images) && images.length > 0) {
                   coverImage = images[0];
                 }
               } catch (e) { console.error("Failed to parse imageUrls", e); }
              
              return (
              <CarouselItem key={item.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div 
                  className="p-1 cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedItem(item) }}
                  aria-label={t('PortfolioGrid.viewDetails', { title: item.title })}
                >
                  <div className="relative group aspect-square overflow-hidden">
                    {coverImage ? (
                      <Image
                        src={coverImage.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, 33vw"
                        data-ai-hint={getHint(item.category)}
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary"></div>
                    )}
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-white text-center">
                        <h3 className="text-2xl font-bold font-headline">{item.title}</h3>
                        {item.subcategory && (
                          <>
                            <div className="w-24 h-px bg-white my-2"></div>
                            <p className="text-xs uppercase tracking-widest">{item.subcategory}</p>
                          </>
                        )}
                      </div>
                  </div>
                </div>
              </CarouselItem>
            )})}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2" />
          <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2" />
        </Carousel>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={(isOpen) => !isOpen && setSelectedItem(null)}>
        <DialogContent className="max-w-none w-[95vw] h-[90vh] p-0 border-0 bg-transparent shadow-none">
          {selectedItem && (
              <div className="grid grid-cols-1 md:grid-cols-4 h-full">
                <div className="relative w-full h-full md:col-span-3 bg-black">
                   <Carousel key={selectedItem.id} className="w-full h-full" setApi={setCarouselApi}>
                    <CarouselContent className="h-full">
                      {selectedItemImages.map((image, index) => (
                        <CarouselItem key={index} className="h-full">
                           <div className="w-full h-full flex items-center justify-center overflow-hidden">
                            <Image
                              src={image.imageUrl}
                              alt={`${selectedItem.title} - image ${index + 1}`}
                              width={image.width}
                              height={image.height}
                              className="object-contain w-auto h-full max-w-full"
                              sizes="(max-width: 768px) 95vw, 70vw"
                              data-ai-hint={getHint(selectedItem.category)}
                            />
                           </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                     {selectedItemImages.length > 1 && (
                        <>
                          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
                          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
                        </>
                      )}
                  </Carousel>
                </div>
                <div className="p-8 flex flex-col justify-center bg-secondary h-full md:col-span-1 overflow-y-auto">
                  <DialogTitle className="text-3xl font-bold font-headline mb-2 text-primary">{selectedItem.title}</DialogTitle>
                  <div className="flex items-center gap-4 mb-4">
                    <p className="text-sm uppercase text-muted-foreground tracking-widest">{categoryLabels[selectedItem.category as PortfolioCategory]}</p>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{selectedItem.date}</span>
                    </div>
                  </div>
                  <DialogDescription className="text-foreground/80 leading-relaxed">{selectedItem.description}</DialogDescription>
                </div>
              </div>
            )
          }
        </DialogContent>
      </Dialog>
    </>
  );
}
