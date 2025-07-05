import { db } from '@/lib/db';
import { HomeView } from '@/components/home-view';
import type { PortfolioItem } from '@/lib/db/types';
import { portfolioItems } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Page() {
  let featuredItems: PortfolioItem[] = [];
  try {
    featuredItems = await db.query.portfolioItems.findMany({
      orderBy: [desc(portfolioItems.createdAt)],
      limit: 8,
    });
  } catch (error) {
    console.error("Failed to fetch featured items from database:", error);
    // Let the page render with empty items. 
    // The component can decide what to do with an empty array.
  }
  
  return <HomeView featuredItems={featuredItems} />;
}
