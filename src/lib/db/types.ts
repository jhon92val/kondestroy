import type { InferSelectModel, InferInsertModel } from 'drizzle-orm';
import * as schema from './schema';

export type PortfolioItem = InferSelectModel<typeof schema.portfolioItems>;
export type NewPortfolioItem = InferInsertModel<typeof schema.portfolioItems>;
export type Post = InferSelectModel<typeof schema.posts>;
export type NewPost = InferInsertModel<typeof schema.posts>;
export type User = InferSelectModel<typeof schema.users>;
export type NewUser = InferInsertModel<typeof schema.users>;
