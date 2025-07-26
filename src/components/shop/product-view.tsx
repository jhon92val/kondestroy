
"use client"

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import type { Product } from '@/lib/db/types';
import { useI18n } from '@/components/i18n-provider';
import { formatCurrency } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { DialogTitle } from '@/components/ui/dialog';

interface ProductViewProps {
  product: Product;
}

export function ProductView({ product }: ProductViewProps) {
  const { t } = useI18n();
  const { toast } = useToast();
  
  const images = useMemo((): string[] => {
    try {
      return JSON.parse(product.imageUrls as string);
    } catch (e) {
      console.error("Failed to parse product imageUrls", e);
      return [];
    }
  }, [product.imageUrls]);

  const [selectedImage, setSelectedImage] = useState(images[0] || 'https://placehold.co/600x600.png');

  const handleAddToCart = () => {
    toast({
      title: t('ShopPage.addToCartSuccessTitle', { name: product.name }),
      description: t('ShopPage.addToCartSuccessDescription'),
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div className="space-y-4">
        <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
          <Image
            src={selectedImage}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint="product photo"
          />
        </div>
        {images.length > 1 && (
          <Carousel
            opts={{
              align: "start",
              loop: images.length > 4,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {images.map((img, index) => (
                <CarouselItem key={index} className="basis-1/4 pl-2">
                   <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedImage(img)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedImage(img) }}
                      className={cn(
                        "relative aspect-square bg-muted rounded-md overflow-hidden cursor-pointer ring-2 ring-transparent transition-all",
                        selectedImage === img && "ring-primary ring-offset-2"
                      )}
                    >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                   </div>
                </CarouselItem>
              ))}
            </CarouselContent>
             <CarouselPrevious className="absolute left-[-0.5rem] top-1/2 -translate-y-1/2" />
             <CarouselNext className="absolute right-[-0.5rem] top-1/2 -translate-y-1/2" />
          </Carousel>
        )}
      </div>

      <div className="space-y-6 py-4">
        <div>
          <DialogTitle className="text-3xl font-extrabold font-headline tracking-tight text-foreground uppercase">{product.name}</DialogTitle>
          <p className="text-2xl font-bold text-primary mt-2">{formatCurrency(product.price)}</p>
        </div>
        
        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
        
        <div className="space-y-4">
            <Button size="lg" className="w-full uppercase" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5"/>
                {t('ShopPage.addToCart')}
            </Button>
            {product.stock <= 10 && product.stock > 0 && (
                <p className="text-sm text-destructive text-center">
                    {t('ShopPage.lowStock', { count: product.stock })}
                </p>
            )}
            {product.stock === 0 && (
                 <p className="text-sm text-center text-muted-foreground">
                    {t('ShopPage.outOfStock')}
                </p>
            )}
        </div>
      </div>
    </div>
  );
}
