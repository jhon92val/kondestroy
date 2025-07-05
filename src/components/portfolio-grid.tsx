
"use client";

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import type { PortfolioItem } from '@/lib/db/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { useI18n } from './i18n-provider';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationLink,
} from '@/components/ui/pagination';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';

type PortfolioCategory = 'graphic design' | 'photography' | 'collage';
const categories: PortfolioCategory[] = ['graphic design', 'photography', 'collage'];
const allCategories = ['all', ...categories] as const;
type FilterCategory = typeof allCategories[number];

type ImageInfo = { imageUrl: string, width: number, height: number };

const ITEMS_PER_PAGE = 6;

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (carouselApi) {
      const timer = setTimeout(() => {
        carouselApi.reInit();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [carouselApi, selectedItem]);


  const filteredData = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const currentItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, filteredData]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getHint = (category: string): string => {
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

  const selectedItemImages = useMemo((): ImageInfo[] => {
    if (!selectedItem) return [];
    try {
      return JSON.parse(selectedItem.imageUrls);
    } catch (e) {
      console.error("Failed to parse imageUrls for dialog", e);
      return [];
    }
  }, [selectedItem]);

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  return (
    <div className="space-y-12">
      <div className="flex justify-center flex-wrap gap-2">
        {allCategories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'default' : 'secondary'}
            onClick={() => setFilter(category)}
            className="uppercase transition-colors"
          >
            {categoryLabels[category]}
          </Button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage + filter}
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 min-h-[500px]"
        >
          {currentItems.map((item) => {
            let coverImage: ImageInfo | null = null;
            try {
              const images = JSON.parse(item.imageUrls);
              if (Array.isArray(images) && images.length > 0) {
                coverImage = images[0];
              }
            } catch (e) { console.error("Failed to parse imageUrls", e); }

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="cursor-pointer"
                onClick={() => setSelectedItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedItem(item) }}
                aria-label={t('PortfolioGrid.viewDetails', { title: item.title })}
              >
                <Card className="overflow-hidden group border-2 border-transparent hover:border-primary transition-all duration-300 h-full will-change-transform rounded-none">
                  <CardContent className="p-0 h-full">
                    <div className="relative aspect-square h-full">
                      {coverImage ? (
                        <Image
                          src={coverImage.imageUrl}
                          alt={item.title}
                          fill
                          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                          data-ai-hint={getHint(item.category)}
                        />
                      ) : (
                         <div className="w-full h-full bg-secondary"></div>
                      )}
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-white text-center">
                        <h3 className="text-2xl font-bold font-headline">{item.title}</h3>
                        <div className="w-24 h-px bg-white my-2"></div>
                        <p className="text-xs uppercase tracking-widest">{categoryLabels[item.category as FilterCategory]}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </AnimatePresence>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(currentPage - 1);
                }}
                aria-disabled={currentPage === 1}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : undefined}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }).map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(i + 1);
                  }}
                  isActive={currentPage === i + 1}
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handlePageChange(currentPage + 1);
                }}
                aria-disabled={currentPage === totalPages}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : undefined}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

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
                  <p className="text-sm uppercase text-muted-foreground tracking-widest">{categoryLabels[selectedItem.category as FilterCategory]}</p>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedItem.date}</span>
                  </div>
                </div>
                <DialogDescription className="text-foreground/80 leading-relaxed">{selectedItem.description}</DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
