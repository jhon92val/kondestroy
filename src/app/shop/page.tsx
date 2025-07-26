
'use client';

import { useState, useEffect } from 'react';
import { ProductCard } from '@/components/shop/product-card';
import { useI18n } from '@/components/i18n-provider';
import type { Product } from '@/lib/db/types';
import { Loader2 } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ProductView } from '@/components/shop/product-view';

export default function ShopPage() {
    const { t } = useI18n();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products');
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="bg-white text-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
                        {t('ShopPage.title')}
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        {t('ShopPage.description')}
                    </p>
                </div>
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard 
                                key={product.id} 
                                product={product} 
                                onClick={() => setSelectedProduct(product)}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500">{t('ShopPage.noProducts') || "No products available at the moment."}</p>
                )}
            </div>
            
            <Dialog open={!!selectedProduct} onOpenChange={(isOpen) => !isOpen && setSelectedProduct(null)}>
                <DialogContent className="max-w-4xl p-0 border-0">
                    {selectedProduct && <ProductView product={selectedProduct} />}
                </DialogContent>
            </Dialog>
        </div>
    )
}
