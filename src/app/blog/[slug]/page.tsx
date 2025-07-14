import { db } from '@/lib/db';
import { posts as postsTable } from '@/lib/db/schema';
import { eq, desc, not } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { BlogPostView } from '@/components/blog-post-view';
import type { Post } from '@/lib/db/types';
import { sql } from 'drizzle-orm';

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await db.query.posts.findFirst({
    where: eq(postsTable.slug, params.slug),
  });

  if (!post) {
    notFound();
  }
  
  // Increment view count
  await db.update(postsTable)
    .set({ views: sql`${postsTable.views} + 1` })
    .where(eq(postsTable.id, post.id));
    
  // Fetch most viewed posts for the sidebar
  const mostViewedPosts = await db.query.posts.findMany({
    where: not(eq(postsTable.id, post.id)),
    orderBy: [desc(postsTable.views)],
    limit: 4,
  });

  return <BlogPostView post={post as any} mostViewedPosts={mostViewedPosts} />;
}

export async function generateStaticParams() {
    const posts = await db.select({ slug: postsTable.slug }).from(postsTable);
    
    return posts.map((post) => ({
      slug: post.slug,
    }));
}
