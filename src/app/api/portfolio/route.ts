import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get('limit');
  
  try {
    const queryOptions = {
      orderBy: {
        createdAt: 'desc'
      },
      take: limit ? parseInt(limit) : undefined,
    };
    
    const items = await prisma.portfolioItem.findMany(queryOptions as any);
    return NextResponse.json(items);
  } catch (error) {
    console.error("Failed to fetch portfolio items:", error);
    return NextResponse.json({ error: "Failed to fetch portfolio items" }, { status: 500 });
  }
}

const portfolioItemSchema = z.object({
    title: z.string(),
    category: z.string(),
    subcategory: z.string().optional().nullable(),
    description: z.string(),
    date: z.string(),
    imageUrl: z.string(),
    width: z.number(),
    height: z.number(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const data = portfolioItemSchema.parse(json);
    
    const newItem = await prisma.portfolioItem.create({
      data: data as any,
    });
    
    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }
    console.error("Failed to create portfolio item:", error);
    return NextResponse.json({ error: "Failed to create portfolio item" }, { status: 500 });
  }
}
