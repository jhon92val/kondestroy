
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { posts as postsTable } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';
import { z } from 'zod';
import slugify from 'slugify';

export async function GET(request: Request) {
  try {
    const posts = await db.query.posts.findMany({
        orderBy: [desc(postsTable.createdAt)],
    });
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

const postSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters.'),
    category: z.string().min(1, 'Category is required.'),
    author: z.string().min(1, 'Author is required.'),
    date: z.string(),
    excerpt: z.string().min(10, 'Excerpt must be at least 10 characters.'),
    content: z.string().min(15, 'Content must be at least 15 characters.'),
    imageUrls: z.string().min(1, 'At least one image is required.'),
    imageHint: z.string().optional().nullable(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const data = postSchema.parse(json);
    
    const slug = slugify(data.title, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });

    const newPosts = await db.insert(postsTable)
      .values({
        ...data,
        slug,
      })
      .returning();
      
    return NextResponse.json(newPosts[0], { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessages = error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join(', ');
      return NextResponse.json({ error: errorMessages }, { status: 400 });
    }
    console.error("Failed to create post:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
