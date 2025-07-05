
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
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
        const item = await prisma.portfolioItem.findUnique({
            where: { id: parseInt(params.id, 10) },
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
    const json = await request.json();
    const data = portfolioItemUpdateSchema.parse(json);
    
    const updatedItem = await prisma.portfolioItem.update({
      where: { id: parseInt(params.id, 10) },
      data: data as any,
    });
    
    return NextResponse.json(updatedItem);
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
        await prisma.portfolioItem.delete({
            where: { id: parseInt(params.id, 10) },
        });
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("Failed to delete item:", error);
        return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
    }
}
