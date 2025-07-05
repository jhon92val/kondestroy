
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { portfolioItems } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const portfolioItemUpdateSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters.'),
    category: z.string().min(1, 'Category is required.'),
    subcategory: z.string().optional().nullable(),
    description: z.string().min(10, 'Description must be at least 10 characters.'),
    date: z.string(),
    imageUrl: z.string().min(1, 'Image is required.'),
    width: z.number(),
    height: z.number(),
});

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const id = parseInt(params.id, 10);
        const item = await db.query.portfolioItems.findFirst({
            where: eq(portfolioItems.id, id),
        });
        if (!item) {
            return NextResponse.json({ error: "Item not found" }, { status: 404 });
        }
        return NextResponse.json(item);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch item" }, { status: 500 });
    }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id, 10);
    const json = await request.json();
    const data = portfolioItemUpdateSchema.parse(json);
    
    const updatedItems = await db.update(portfolioItems)
      .set(data)
      .where(eq(portfolioItems.id, id))
      .returning();
    
    if (updatedItems.length === 0) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    
    return NextResponse.json(updatedItems[0]);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("Failed to update item:", error);
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const id = parseInt(params.id, 10);
        await db.delete(portfolioItems).where(eq(portfolioItems.id, id));
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("Failed to delete item:", error);
        return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
    }
}
