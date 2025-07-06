
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { posts as postsTable } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import slugify from 'slugify';

const postUpdateSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters.'),
    category: z.string().min(1, 'Category is required.'),
    author: z.string().min(1, 'Author is required.'),
    date: z.string(),
    excerpt: z.string().min(10, 'Excerpt must be at least 10 characters.'),
    content: z.string().min(10, 'Content must be at least 10 characters.'),
    imageUrl: z.string().url('A valid image URL is required.'),
    imageHint: z.string().optional().nullable(),
});

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const id = parseInt(params.id, 10);
        const post = await db.query.posts.findFirst({
            where: eq(postsTable.id, id),
        });
        if (!post) {
            return NextResponse.json({ error: "Post not found" }, { status: 404 });
        }
        return NextResponse.json(post);
    } catch (error) {
        console.error("Failed to fetch post:", error);
        return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 });
    }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id, 10);
    const json = await request.json();
    const data = postUpdateSchema.parse(json);

    const slug = slugify(data.title, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });
    
    const updatedPosts = await db.update(postsTable)
      .set({
        ...data,
        slug,
        content: JSON.stringify(data.content.split('\n').filter(p => p.trim() !== '')),
      })
      .where(eq(postsTable.id, id))
      .returning();
    
    if (updatedPosts.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    
    return NextResponse.json(updatedPosts[0]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("Failed to update post:", error);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const id = parseInt(params.id, 10);
        await db.delete(postsTable).where(eq(postsTable.id, id));
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("Failed to delete post:", error);
        return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
    }
}
