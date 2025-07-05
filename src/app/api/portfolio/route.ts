import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limitParam = searchParams.get('limit');
  const limit = limitParam ? parseInt(limitParam, 10) : undefined;
  
  try {
    const queryOptions: Prisma.PortfolioItemFindManyArgs = {
      orderBy: {
        createdAt: 'desc'
      },
    };
    if (limit && !isNaN(limit)) {
        queryOptions.take = limit;
    }
    
    const items = await prisma.portfolioItem.findMany(queryOptions);
    return NextResponse.json(items);
  } catch (error) {
    console.error("Failed to fetch portfolio items:", error);
    return NextResponse.json({ error: "Failed to fetch portfolio items" }, { status: 500 });
  }
}

const portfolioItemSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters.'),
    category: z.string().min(1, 'Category is required.'),
    subcategory: z.string().optional().nullable(),
    description: z.string().min(10, 'Description must be at least 10 characters.'),
    date: z.string(),
    imageUrl: z.string().min(1, 'Image is required.'),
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
