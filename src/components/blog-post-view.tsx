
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

const MostViewedSection = ({ posts }: { posts: Post[] }) => {
  const { t } = useI18n();
  if (posts.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-gray-200">
      <h2 className="text-3xl font-bold font-headline uppercase text-gray-900 mb-8 text-center">{t('BlogPage.youMightLike')}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post) => {
          let coverImage: ImageInfo | null = null;
          try {
            if (post.imageUrls) {
              const images: ImageInfo[] = JSON.parse(post.imageUrls);
              coverImage = images.length > 0 ? images[0] : null;
            }
          } catch (e) {
            console.error("Failed to parse imageUrls for related posts", e);
          }

          return (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-md">
                {coverImage ? (
                  <Image 
                    src={coverImage.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <div className="w-full h-full bg-muted rounded-md" />
                )}
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors line-clamp-2 text-gray-900">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <Eye className="h-3 w-3" />
                  <span>{post.views.toLocaleString()} {t('BlogPage.views')}</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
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
    <div className="bg-white text-black">
      <main className="w-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <article>
            <div className="max-w-4xl mx-auto">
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
            </div>
          </article>

          <MostViewedSection posts={mostViewedPosts} />
        </div>
      </main>
    </div>
  );
}
