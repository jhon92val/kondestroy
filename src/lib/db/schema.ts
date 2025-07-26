import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const portfolioItems = sqliteTable('portfolio_items', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  category: text('category').notNull(),
  subcategory: text('subcategory'),
  description: text('description').notNull(),
  date: text('date').notNull(),
  imageUrls: text('imageUrls').notNull(), // JSON string of { imageUrl: string, width: number, height: number }[]
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(CURRENT_TIMESTAMP)`),
});

export const posts = sqliteTable('posts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  date: text('date').notNull(),
  category: text('category').notNull(),
  author: text('author').notNull(),
  excerpt: text('excerpt').notNull(),
  imageUrls: text('imageUrls').notNull(), // JSON string of { imageUrl: string, width: number, height: number }[]
  imageHint: text('imageHint'),
  content: text('content').notNull(), // Storing HTML content as a string
  views: integer('views').default(0).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(CURRENT_TIMESTAMP)`),
});

export const users = sqliteTable('users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    hashedPassword: text('hashedPassword').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(CURRENT_TIMESTAMP)`),
});
