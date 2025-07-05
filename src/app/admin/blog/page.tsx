import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, Pencil, Trash2 } from "lucide-react"
import { db } from "@/lib/db"
import { posts as postsTable } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';
import Link from "next/link"

export default async function BlogAdminPage() {
    const posts = await db.query.posts.findMany({
      orderBy: [desc(postsTable.createdAt)],
    });

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight uppercase">Manage Blog</h1>
            <p className="text-muted-foreground">Create, edit, or delete your blog posts.</p>
        </div>
        <Button disabled>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Post
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {posts.map((post) => (
                    <TableRow key={post.slug}>
                        <TableCell className="font-medium">{post.title}</TableCell>
                        <TableCell><Badge variant="secondary">{post.category}</Badge></TableCell>
                        <TableCell>{post.author}</TableCell>
                        <TableCell>{post.date}</TableCell>
                        <TableCell className="text-right">
                             <Button variant="ghost" size="icon" disabled>
                                <Pencil className="h-4 w-4" />
                             </Button>
                             <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" disabled>
                                <Trash2 className="h-4 w-4" />
                             </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </div>
       <p className="text-sm text-muted-foreground mt-4">Note: Blog post management is not yet implemented.</p>
    </div>
  )
}
