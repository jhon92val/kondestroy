import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';
import { ProductCard } from '@/components/shop/product-card';
import { I18nProvider, useI18n } from '@/components/i18n-provider';
import type { Product } from '@/lib/db/types';

export const revalidate = 60; // Revalidate every 60 seconds

function ShopPageClient({ products }: { products: Product[] }) {
    const {t} = useI18n();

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
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}


export default async function ShopPage() {
    let shopProducts: Product[] = [];
    try {
        shopProducts = await db.query.products.findMany({
            orderBy: [desc(products.createdAt)],
        });
    } catch (error) {
        console.error("Failed to fetch products:", error);
    }
    
    return (
        <I18nProvider>
            <ShopPageClient products={shopProducts} />
        </I18nProvider>
    );
}
