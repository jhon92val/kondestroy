export type PortfolioCategory = 'graphic design' | 'photography' | 'collage';

export interface PortfolioItem {
  id: number;
  title: string;
  category: PortfolioCategory;
  subcategory?: string;
  imageUrl: string;
  description: string;
  width: number;
  height: number;
  date: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    title: 'Abstract Forms',
    category: 'graphic design',
    subcategory: 'Posters',
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'A series of posters exploring abstract geometric forms and vibrant color palettes.',
    width: 800,
    height: 600,
    date: 'March 2024',
  },
  {
    id: 2,
    title: 'Urban Decay',
    category: 'photography',
    imageUrl: 'https://placehold.co/600x800.png',
    description: 'A photographic journey through abandoned urban spaces, capturing beauty in decay.',
    width: 600,
    height: 800,
    date: 'February 2024',
  },
  {
    id: 3,
    title: 'Fragmented Realities',
    category: 'collage',
    imageUrl: 'https://placehold.co/800x800.png',
    description: 'Digital collages that blend vintage imagery with futuristic elements to create surreal narratives.',
    width: 800,
    height: 800,
    date: 'January 2024',
  },
  {
    id: 4,
    title: 'Minimalist Branding',
    category: 'graphic design',
    subcategory: 'Branding',
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'A complete branding package for a startup, focusing on clean lines and minimalist aesthetics.',
    width: 800,
    height: 600,
    date: 'December 2023',
  },
  {
    id: 5,
    title: 'Nature\'s Portrait',
    category: 'photography',
    imageUrl: 'https://placehold.co/600x800.png',
    description: 'Capturing the serene and powerful moments of nature in a series of portraits.',
    width: 600,
    height: 800,
    date: 'November 2023',
  },
  {
    id: 6,
    title: 'Retro Dreams',
    category: 'collage',
    imageUrl: 'https://placehold.co/800x800.png',
    description: 'A collection of collages that evoke a sense of nostalgia with a modern twist.',
    width: 800,
    height: 800,
    date: 'October 2023',
  },
  {
    id: 7,
    title: 'Typographic Posters',
    category: 'graphic design',
    subcategory: 'Posters',
    imageUrl: 'https://placehold.co/600x800.png',
    description: 'Experimental typography poster series.',
    width: 600,
    height: 800,
    date: 'September 2023',
  },
  {
    id: 8,
    title: 'Street Moments',
    category: 'photography',
    imageUrl: 'https://placehold.co/800x600.png',
    description: 'Candid street photography from travels around the world.',
    width: 800,
    height: 600,
    date: 'August 2023',
  },
  {
    id: 9,
    title: 'Paper Worlds',
    category: 'collage',
    imageUrl: 'https://placehold.co/800x800.png',
    description: 'Intricate paper collages creating miniature worlds.',
    width: 800,
    height: 800,
    date: 'July 2023',
  },
];
