"use client"

import * as React from 'react';
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from '@/lib/utils';
import { useI18n } from './i18n-provider';


export function HeroCarousel() {
  const { t } = useI18n();
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  const heroContent = [
    { text: t('HomePage.carousel.slide1') },
    { text: t('HomePage.carousel.slide2') },
    { text: t('HomePage.carousel.slide3') },
  ];

  const plugin = React.useRef(
    Autoplay({ delay: 10000, stopOnInteraction: true, stopOnMouseEnter: true })
  )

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
        plugins={[plugin.current]}
        opts={{
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-0 h-[50vh] min-h-[400px]">
          {heroContent.map((item, index) => (
            <CarouselItem key={index} className="pl-4 md:pl-8">
              <div className="h-full w-full flex flex-col justify-center relative">
                 
                <div className="space-y-2">
                    {item.text.map((line: string, lineIndex: number) => (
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
