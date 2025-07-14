
"use client";

import type { Post } from '@/lib/db/types';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/components/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft, Eye } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import React, { useMemo } from 'react';
import Autoplay from "embla-carousel-autoplay";

type ImageInfo = { imageUrl: string; width: number; height: number };

const MostViewedSidebar = ({ posts }: { posts: Post[] }) => {
  const { t } = useI18n();

  const getFirstImage = (imageUrls: string): ImageInfo | null => {
    try {
      const images: ImageInfo[] = JSON.parse(imageUrls);
      return images.length > 0 ? images[0] : null;
    } catch (e) {
      console.error("Failed to parse imageUrls for sidebar", e);
      return null;
    }
  };


  return (
    <div className="bg-secondary text-secondary-foreground h-full p-6 lg:p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold font-headline uppercase text-primary mb-6">{t('BlogPage.mostViewed')}</h2>
      <div className="space-y-6">
        {posts.map((post) => {
          const firstImage = getFirstImage(post.imageUrls);
          return (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex items-start gap-4">
              <div className="relative w-20 h-20 shrink-0">
                {firstImage ? (
                  <Image 
                    src={firstImage.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover rounded-md"
                    sizes="80px"
                  />
                ) : (
                  <div className="w-full h-full bg-muted rounded-md" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2 text-foreground">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <Eye className="h-3 w-3" />
                  <span>{post.views.toLocaleString()} {t('BlogPage.views')}</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export function BlogPostView({ post, mostViewedPosts }: { post: Post, mostViewedPosts: Post[] }) {
  const { t } = useI18n();
  
  const postImages = useMemo((): ImageInfo[] => {
    try {
        if (post.imageUrls) {
            const images = JSON.parse(post.imageUrls);
            if (Array.isArray(images) && images.length > 0) {
                return images;
            }
        }
    } catch (e) {
        console.error("Failed to parse imageUrls for post", e);
    }
    return [];
  }, [post.imageUrls]);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  )

  return (
    <div className="bg-white text-black lg:flex">
      <main className="w-full lg:w-3/4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <article>
            <header className="mb-8">
              <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm">
                  <ArrowLeft className="h-4 w-4" />
                  {t('BlogPage.backToBlog')}
              </Link>
              <Badge variant="secondary" className="mb-2 uppercase">{post.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{t('BlogPage.by')} {post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{t('BlogPage.postedOn')} {post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  <span>{post.views.toLocaleString()} {t('BlogPage.views')}</span>
                </div>
              </div>
            </header>

            {postImages.length > 1 ? (
              <Carousel 
                className="w-full mb-8"
                plugins={[plugin.current]}
                opts={{ loop: true }}
              >
                <CarouselContent>
                  {postImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="relative aspect-video">
                        <Image
                          src={image.imageUrl}
                          alt={`${post.title} - image ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 75vw"
                          data-ai-hint={post.imageHint ?? undefined}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
                <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
              </Carousel>
            ) : postImages.length === 1 ? (
              <div className="relative aspect-video mb-8">
                <Image
                  src={postImages[0].imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  data-ai-hint={post.imageHint ?? undefined}
                />
              </div>
            ) : null}

            <div
              className="prose dark:prose-invert prose-lg max-w-none text-black"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>
      </main>
      
      <aside className="hidden lg:block lg:w-1/4 h-screen lg:fixed lg:right-0 lg:top-0">
          <MostViewedSidebar posts={mostViewedPosts} />
      </aside>

    </div>
  );
}
