"use client"
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import type { Product } from '@/lib/db/types';
import { useI18n } from '@/components/i18n-provider';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { formatCurrency } from '@/lib/format';

interface ProductCardProps {
    product: Product;
    onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
    const { t } = useI18n();
    const { toast } = useToast();

    const firstImage = product.imageUrls && JSON.parse(product.imageUrls as string)[0];

    const handleAddToCart = (e: React.MouseEvent) => {
        e.stopPropagation();
        toast({
            title: t('ShopPage.addToCartSuccessTitle', { name: product.name }),
            description: t('ShopPage.addToCartSuccessDescription'),
        });
    };

    return (
        <Card 
            className="overflow-hidden group border-0 hover:shadow-primary/40 transition-shadow duration-300 h-full flex flex-col rounded-none shadow-md cursor-pointer"
            onClick={onClick}
        >
            <CardContent className="p-0">
                <div className="relative aspect-square">
                    {firstImage ? (
                        <Image
                            src={firstImage}
                            alt={product.name}
                            fill
                            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            data-ai-hint="product photo"
                        />
                    ) : (
                        <div className="w-full h-full bg-secondary flex items-center justify-center">
                            <ShoppingCart className="w-12 h-12 text-muted-foreground" />
                        </div>
                    )}
                </div>
            </CardContent>
            <div className="p-4 flex flex-col flex-grow">
                <div className='flex-grow'>
                    <CardTitle className="text-base font-bold leading-tight mb-1">{product.name}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground line-clamp-2">
                        {product.description}
                    </CardDescription>
                </div>
                <div className="mt-4 flex justify-between items-center">
                    <p className="text-lg font-extrabold text-primary">
                        {formatCurrency(product.price)}
                    </p>
                    <Button variant="secondary" size="sm" onClick={handleAddToCart}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        {t('ShopPage.addToCart')}
                    </Button>
                </div>
            </div>
        </Card>
    );
}
