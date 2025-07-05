
"use client"
import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/components/i18n-provider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight } from 'lucide-react';
import {Post} from '@prisma/client';

// This page should be a server component to fetch data,
// but for now we keep it simple and pass data from a loader.
// This is a temporary solution until the whole page is refactored.
export default function BlogPage({posts}: {posts: Post[]}) {
  const { t } = useI18n();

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.slug} className="flex flex-col overflow-hidden rounded-none border-2 border-transparent hover:border-primary transition-all duration-300">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-video">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    data-ai-hint={post.imageHint}
                  />
                </div>
              </Link>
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
              <CardFooter className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                  <span>{t('BlogPage.readMore')}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
