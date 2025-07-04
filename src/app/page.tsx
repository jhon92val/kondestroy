import { HeroCarousel } from '@/components/hero-carousel';
import { PortfolioGrid } from '@/components/portfolio-grid';

export default function Home() {
  return (
    <div className="space-y-24 md:space-y-32">
      <HeroCarousel />
      <section>
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">
                Featured Work
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                A selection of my favorite projects.
            </p>
        </div>
        <PortfolioGrid />
      </section>
    </div>
  );
}
