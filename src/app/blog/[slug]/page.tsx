import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { BlogPostView } from '@/components/blog-post-view';
import type { Post } from '@prisma/client';

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
  });

  if (!post) {
    notFound();
  }

  return <BlogPostView post={post as any} />;
}

export async function generateStaticParams() {
    const posts = await prisma.post.findMany({
      select: { slug: true },
    });
    
    return posts.map((post) => ({
      slug: post.slug,
    }));
}
