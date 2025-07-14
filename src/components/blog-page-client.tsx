
"use client"
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight } from 'lucide-react';
import type { Post } from '@/lib/db/types';

const PostCard = ({ post, orientation = 'vertical', className = '' }: { post: Post, orientation?: 'vertical' | 'horizontal', className?: string }) => {
  const { t } = useI18n();
  const isHorizontal = orientation === 'horizontal';

  return (
    <Card className={`flex flex-col overflow-hidden rounded-none border-2 border-transparent hover:border-primary transition-all duration-300 ${isHorizontal ? 'md:flex-row' : ''} ${className}`}>
      <Link href={`/blog/${post.slug}`} className={`block ${isHorizontal ? 'md:w-1/2' : ''}`}>
        <div className={`relative ${isHorizontal ? 'h-full min-h-[300px]' : 'aspect-video'}`}>
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            sizes={isHorizontal ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
            data-ai-hint={post.imageHint ?? undefined}
          />
        </div>
      </Link>
      <div className={`flex flex-col flex-grow ${isHorizontal ? 'md:w-1/2' : ''}`}>
        <CardHeader>
          <Badge variant="secondary" className="uppercase w-fit mb-2">{post.category}</Badge>
          <CardTitle className="text-2xl font-bold font-headline uppercase leading-tight">
            <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
              {post.title}
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription className="text-gray-700 line-clamp-3">
            {post.excerpt}
          </CardDescription>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-sm text-gray-500 mt-auto">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{post.date}</span>
          </div>
          <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
            <span>{t('BlogPage.readMore')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </CardFooter>
      </div>
    </Card>
  );
};


export function BlogPageClient({posts}: {posts: Post[]}) {
  const { t } = useI18n();
  
  const latestPost = posts.length > 0 ? posts[0] : null;
  const nextTwoPosts = posts.slice(1, 3);
  const otherPosts = posts.slice(3);

  return (
    <div className="bg-white text-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
            {t('BlogPage.title')}
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            {t('BlogPage.description')}
          </p>
        </div>

        <div className="space-y-12">
          {latestPost && (
            <section>
              <PostCard post={latestPost} orientation="horizontal" />
            </section>
          )}

          {nextTwoPosts.length > 0 && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {nextTwoPosts.map((post) => (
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
