
"use client";

import type { Post } from '@/lib/db/types';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/components/i18n-provider';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { useMemo } from 'react';

export function BlogPostView({ post }: { post: Post }) {
  const { t } = useI18n();
  
  const contentParagraphs = useMemo(() => {
    if (typeof post.content === 'string') {
      try {
        const parsed = JSON.parse(post.content);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        // Fallback for non-JSON string content
        return [post.content];
      }
    }
    return [];
  }, [post.content]);

  return (
    <div className="bg-white text-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm">
                <ArrowLeft className="h-4 w-4" />
                {t('BlogPage.backToBlog')}
            </Link>
            <Badge variant="secondary" className="mb-2 uppercase">{post.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-gray-900 uppercase">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 mt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{t('BlogPage.by')} {post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{t('BlogPage.postedOn')} {post.date}</span>
              </div>
            </div>
          </header>

          <div className="relative aspect-video mb-8">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              data-ai-hint={post.imageHint ?? undefined}
            />
          </div>

          <div className="prose prose-lg max-w-none prose-p:text-gray-800 prose-headings:text-gray-900 prose-headings:font-headline prose-a:text-primary hover:prose-a:underline">
            {contentParagraphs.map((paragraph, index) => (
              <p key={index} className="mb-4 leading-relaxed whitespace-pre-wrap">{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
