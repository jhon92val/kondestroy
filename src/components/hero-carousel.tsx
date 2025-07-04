"use client"

import * as React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from '@/lib/utils';

const heroContent = [
    { text: ['ALL', 'PHOTO', 'GRAPHIC'] },
    { text: ['VISUAL', 'IDENTITY', 'DESIGN'] },
    { text: ['COLLAGE', 'SHOP', '& MORE'] },
];


export function HeroCarousel() {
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
    <section className="w-full">
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-0 h-[50vh] min-h-[400px]">
          {heroContent.map((item, index) => (
            <CarouselItem key={index} className="pl-4 md:pl-8">
              <div className="h-full w-full flex flex-col justify-center relative">
                {index === 0 && (
                    <svg
                        className="absolute top-0 left-0 w-16 h-16 md:w-24 md:h-24 text-primary -translate-x-4 -translate-y-4"
                        viewBox="0 0 100 100"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                        d="M21.75 55.75L41.25 31.75C42.4167 30.1667 44.5833 30.25 45.75 32L61.25 55.75M41.25 55.75L60.75 31.75C61.9167 30.1667 64.0833 30.25 65.25 32L80.75 55.75"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        />
                    </svg>
                )}
                 
                <div className="space-y-2">
                    {item.text.map((line, lineIndex) => (
                         <h1 
                            key={lineIndex} 
                            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-foreground tracking-tighter leading-none"
                        >
                            {line}
                        </h1>
                    ))}
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                className={cn(
                  "h-2 w-2 rounded-full p-0 bg-muted transition-all duration-300",
                  "hover:bg-foreground/80",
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
