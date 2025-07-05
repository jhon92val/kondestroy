
"use client";

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import type { PortfolioItem } from '@prisma/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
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

const ITEMS_PER_PAGE = 6;

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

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
          {currentItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="cursor-pointer"
              onClick={() => setSelectedImage(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedImage(item) }}
              aria-label={t('PortfolioGrid.viewDetails', { title: item.title })}
            >
              <Card className="overflow-hidden group border-2 border-transparent hover:border-primary transition-all duration-300 h-full will-change-transform rounded-none">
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
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-white text-center">
                      <h3 className="text-2xl font-bold font-headline">{item.title}</h3>
                      <div className="w-24 h-px bg-white my-2"></div>
                      <p className="text-xs uppercase tracking-widest">{categoryLabels[item.category as FilterCategory]}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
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

      <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
        <DialogContent className="max-w-none w-[95vw] h-[90vh] p-0 border-0 bg-transparent shadow-none">
          {selectedImage && (
            <div className="grid grid-cols-1 md:grid-cols-4 h-full">
              <div className="relative w-full h-full md:col-span-3 bg-black">
                <Image
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 95vw, 70vw"
                  data-ai-hint={getHint(selectedImage.category)}
                />
              </div>
              <div className="p-8 flex flex-col justify-center bg-secondary h-full md:col-span-1 overflow-y-auto">
                <DialogTitle className="text-3xl font-bold font-headline mb-2 text-primary">{selectedImage.title}</DialogTitle>
                <div className="flex items-center gap-4 mb-4">
                  <p className="text-sm uppercase text-muted-foreground tracking-widest">{categoryLabels[selectedImage.category as FilterCategory]}</p>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedImage.date}</span>
                  </div>
                </div>
                <DialogDescription className="text-foreground/80 leading-relaxed">{selectedImage.description}</DialogDescription>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
