
"use client"
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight } from 'lucide-react';
import type { Post } from '@/lib/db/types';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from 'react';
import { cn } from '@/lib/utils';

type ImageInfo = { imageUrl: string; width: number; height: number };

const PostCard = ({ post, isFeatured = false }: { post: Post, isFeatured?: boolean }) => {
  const { t } = useI18n();
  
  const getFirstImage = (): ImageInfo | null => {
    try {
      if (post.imageUrls) {
        const images: ImageInfo[] = JSON.parse(post.imageUrls);
        return images.length > 0 ? images[0] : null;
      }
      return null;
    } catch (e) {
      console.error("Failed to parse imageUrls for card", e);
      return null;
    }
  };

  const firstImage = getFirstImage();

  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 h-full shadow-md hover:shadow-primary/50 border-0 rounded-none",
      isFeatured ? "relative text-white" : "flex flex-col"
    )}>
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <div className={cn("relative", isFeatured ? "h-full" : "aspect-video")}>
           {firstImage ? (
            <Image
                src={firstImage.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                sizes={isFeatured ? "(max-width: 1024px) 100vw, 1024px" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                data-ai-hint={post.imageHint ?? undefined}
            />
           ) : (
            <div className="w-full h-full bg-secondary" />
           )}
          {isFeatured && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />}
        </div>
        
        {isFeatured ? (
          <div className="absolute bottom-0 left-0 p-6 flex flex-col justify-end h-full w-full">
            <div>
              <Badge variant="secondary" className="uppercase w-fit mb-2">{post.category}</Badge>
              <CardTitle className="text-6xl font-extrabold font-headline uppercase leading-none tracking-tight">
                {post.title}
              </CardTitle>
              <div className="flex items-center gap-2 text-sm text-white/80 mt-4">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
            </div>
          </div>
        ) : (
           <div className="flex flex-col flex-grow p-6">
              <div className="flex-grow">
                <Badge variant="secondary" className="uppercase w-fit mb-2">{post.category}</Badge>
                <CardTitle className="text-2xl font-bold font-headline uppercase leading-tight">
                  <span className="hover:text-primary transition-colors">
                    {post.title}
                  </span>
                </CardTitle>
                <CardDescription className="text-muted-foreground line-clamp-3 mt-4">
                  {post.excerpt}
                </CardDescription>
              </div>
              <CardFooter className="flex justify-between items-center text-sm text-muted-foreground mt-6 p-0">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                  <span>{t('BlogPage.readMore')}</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </CardFooter>
            </div>
        )}
      </Link>
    </Card>
  );
};


export function BlogPageClient({posts}: {posts: Post[]}) {
  const { t } = useI18n();
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>()
  const [currentSlide, setCurrentSlide] = React.useState(0)

  const carouselPosts = posts.slice(0, 3);
  const secondaryPosts = posts.slice(3, 5);
  const otherPosts = posts.slice(5);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  )

  React.useEffect(() => {
    if (!carouselApi) {
      return
    }

    setCurrentSlide(carouselApi.selectedScrollSnap())

    carouselApi.on("select", () => {
      setCurrentSlide(carouselApi.selectedScrollSnap())
    })
  }, [carouselApi])

  const handleDotClick = (index: number) => {
    carouselApi?.scrollTo(index);
  };

  return (
    <div className="bg-white text-black">
      <div className="space-y-12">
          {carouselPosts.length > 0 && (
            <section className="relative">
                <Carousel 
                    setApi={setCarouselApi}
                    plugins={[plugin.current]}
                    opts={{ loop: true }}
                    className="w-full"
                >
                    <CarouselContent className="h-[70vh]">
                        {carouselPosts.map((post) => (
                            <CarouselItem key={post.slug}>
                                <PostCard post={post} isFeatured={true} />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
                {carouselPosts.length > 1 && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
                        {carouselPosts.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={cn(
                                "h-2 w-2 rounded-full bg-gray-400 transition-all duration-300 hover:bg-gray-600",
                                currentSlide === index && "w-6 bg-primary hover:bg-primary/80"
                            )}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                        ))}
                    </div>
                )}
            </section>
          )}

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
                {t('BlogPage.title')}
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                {t('BlogPage.description')}
              </p>
            </div>
            {secondaryPosts.length > 0 && (
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                {secondaryPosts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                ))}
                </section>
            )}

            {otherPosts.length > 0 && (
                <>
                <div className="border-t border-gray-200 my-12"></div>
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {otherPosts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                    ))}
                </section>
                </>
            )}

            {posts.length === 0 && (
                <div className="text-center py-16">
                    <p className="text-gray-500">{t('BlogPage.noPosts') || "No posts yet. Check back soon!"}</p>
                </div>
                )}
            </div>
      </div>
    </div>
  );
}
