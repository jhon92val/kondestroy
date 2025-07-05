import { db } from '@/lib/db';
import { posts as postsTable } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { BlogPostView } from '@/components/blog-post-view';
import type { Post } from '@/lib/db/types';

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await db.query.posts.findFirst({
    where: eq(postsTable.slug, params.slug),
  });

  if (!post) {
    notFound();
  }

  return <BlogPostView post={post as any} />;
}

export async function generateStaticParams() {
    const posts = await db.select({ slug: postsTable.slug }).from(postsTable);
    
    return posts.map((post) => ({
      slug: post.slug,
    }));
}
