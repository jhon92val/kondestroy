import { db } from '@/lib/db';
import { WorkPageClient } from '@/components/work-page-client';
import type { PortfolioItem } from '@/lib/db/types';
import { portfolioItems } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function WorkPage() {
    let items: PortfolioItem[] = [];
    try {
        items = await db.query.portfolioItems.findMany({
            orderBy: [desc(portfolioItems.createdAt)]
        });
    } catch (error) {
        console.error("Failed to fetch portfolio items for work page:", error);
    }
    
    return (
        <WorkPageClient items={items} />
    );
}
