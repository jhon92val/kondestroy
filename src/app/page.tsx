import { PortfolioGrid } from '@/components/portfolio-grid';

export default function Home() {
  return (
    <section>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">Creative Works</h1>
        <p className="mt-4 text-lg text-muted-foreground">A curated selection of my projects in design, photography, and collage.</p>
      </div>
      <PortfolioGrid />
    </section>
  );
}
