
"use client";

import type { Post } from '@/lib/db/types';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/components/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft, Eye } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from 'react';

type ImageInfo = { imageUrl: string; width: number; height: number };

const MostViewedSidebar = ({ posts }: { posts: Post[] }) => {
  const { t } = useI18n();
  return (
    <div className="bg-secondary text-secondary-foreground h-full p-6 lg:p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold font-headline uppercase text-primary mb-6">{t('BlogPage.mostViewed')}</h2>
      <div className="space-y-6">
        {posts.map((post) => {
          let coverImage: ImageInfo | null = null;
          try {
            if (post.imageUrls) {
              const images: ImageInfo[] = JSON.parse(post.imageUrls);
              coverImage = images.length > 0 ? images[0] : null;
            }
          } catch (e) {
            console.error("Failed to parse imageUrls for sidebar", e);
          }

          return (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex items-start gap-4">
              <div className="relative w-20 h-20 shrink-0">
                {coverImage ? (
                  <Image 
                    src={coverImage.imageUrl}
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
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>()

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  )

  const postImages: ImageInfo[] = React.useMemo(() => {
    try {
      if (post.imageUrls) {
        return JSON.parse(post.imageUrls);
      }
      return [];
    } catch (e) {
      console.error("Failed to parse imageUrls for post view", e);
      return [];
    }
  }, [post.imageUrls]);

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
                  setApi={setCarouselApi}
                  plugins={[plugin.current]}
                  opts={{ loop: true }}
                  className="w-full mb-8"
              >
                  <CarouselContent>
                      {postImages.map((image, index) => (
                          <CarouselItem key={index}>
                              <div className="relative aspect-video">
                                <Image
                                  src={image.imageUrl}
                                  alt={`${post.title} - Image ${index + 1}`}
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
            ) : postImages.length === 1 && (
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
            )}


            <div
              className="prose dark:prose-invert prose-lg max-w-none text-black"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>
      </main>
      
      <aside className="hidden lg:block lg:w-1/4 sticky top-[69px] h-[calc(100vh-69px)]">
          <MostViewedSidebar posts={mostViewedPosts} />
      </aside>

    </div>
  );
}
