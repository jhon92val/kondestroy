"use client"

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { portfolioData } from '@/data/portfolio-data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const handleDotClick = (index: number) => {
    api?.scrollTo(index);
  };


  return (
    <section className="w-full h-full md:-mt-12">
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
        }}
        className="w-full group"
      >
        <CarouselContent className="-ml-0 h-[80vh] md:h-[75vh]">
          {portfolioData.map((item) => (
            <CarouselItem key={item.id} className="pl-0">
              <div className="h-full w-full grid grid-cols-1 md:grid-cols-5 overflow-hidden rounded-lg">
                 <div className="md:col-span-2 flex flex-col justify-center p-8 md:p-12 order-last md:order-first bg-card text-card-foreground">
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">{item.category}</p>
                    <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tighter leading-tight">
                        {item.title}
                    </h1>
                    <p className="mt-4 max-w-md text-base text-muted-foreground leading-relaxed">
                        {item.description}
                    </p>
                    <Button asChild className="mt-8 w-fit">
                        <Link href="#"> 
                            View Details <ArrowRight />
                        </Link>
                    </Button>
                 </div>
                 <div className="md:col-span-3 relative min-h-[300px] md:min-h-0">
                    <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        data-ai-hint="artwork"
                    />
                 </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                className={cn(
                  "h-2 w-2 rounded-full p-0 bg-white/50 transition-all duration-300",
                  "hover:bg-white",
                  current === index ? "w-6 bg-primary hover:bg-primary/90" : "hover:w-3"
                )}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => handleDotClick(index)}
              />
            ))}
        </div>
      </Carousel>
    </section>
  );
}
