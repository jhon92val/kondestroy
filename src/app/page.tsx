
import prisma from '@/lib/prisma';
import { HomeView } from '@/components/home-view';
import type { PortfolioItem } from '@prisma/client';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Page() {
  let featuredItems: PortfolioItem[] = [];
  try {
    featuredItems = await prisma.portfolioItem.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 8,
    });
  } catch (error) {
    console.error("Failed to fetch featured items from database:", error);
    // Let the page render with empty items. 
    // The component can decide what to do with an empty array.
  }
  
  return <HomeView featuredItems={featuredItems} />;
}
