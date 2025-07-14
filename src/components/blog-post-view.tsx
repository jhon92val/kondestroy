
"use client";

import type { Post } from '@/lib/db/types';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/components/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft, Eye } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const MostViewedSidebar = ({ posts }: { posts: Post[] }) => {
  const { t } = useI18n();

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="uppercase font-headline tracking-tight">{t('BlogPage.mostViewed')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex items-start gap-4">
            <div className="relative w-16 h-16 shrink-0">
              <Image 
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover rounded-md"
                sizes="64px"
              />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                <Eye className="h-3 w-3" />
                <span>{post.views.toLocaleString()} {t('BlogPage.views')}</span>
              </div>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

export function BlogPostView({ post, mostViewedPosts }: { post: Post, mostViewedPosts: Post[] }) {
  const { t } = useI18n();

  return (
    <div className="bg-white text-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          
          <article className="lg:col-span-3">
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

            <div className="relative aspect-video mb-8">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 75vw"
                data-ai-hint={post.imageHint ?? undefined}
              />
            </div>

            <div
              className="prose dark:prose-invert prose-lg max-w-none text-black"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
          
          <aside className="lg:col-span-1 lg:sticky lg:top-24 h-fit">
              <MostViewedSidebar posts={mostViewedPosts} />
          </aside>

        </div>
      </div>
    </div>
  );
}
