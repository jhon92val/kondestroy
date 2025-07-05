import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { posts as postsTable } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';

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
