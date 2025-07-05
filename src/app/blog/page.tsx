import { db } from '@/lib/db';
import { posts as postsTable } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';
import { BlogPageClient } from '@/components/blog-page-client';

export const revalidate = 60;

export default async function BlogPage() {
    let posts = [];
    try {
        posts = await db.query.posts.findMany({
            orderBy: [desc(postsTable.createdAt)],
        });
    } catch (error) {
        console.error("Failed to fetch posts:", error);
    }
    
    return <BlogPageClient posts={posts} />;
}
