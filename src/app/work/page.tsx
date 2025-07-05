
import prisma from '@/lib/prisma';
import { WorkPageClient } from '@/components/work-page-client';
import type { PortfolioItem } from '@prisma/client';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function WorkPage() {
    let items: PortfolioItem[] = [];
    try {
        items = await prisma.portfolioItem.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        });
    } catch (error) {
        console.error("Failed to fetch portfolio items for work page:", error);
    }
    
    return (
        <WorkPageClient items={items} />
    );
}
