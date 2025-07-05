'use client';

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
import { blogData } from "@/data/blog-data"
import { PlusCircle, Pencil, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function BlogAdminPage() {
    const { toast } = useToast();

    const handleActionClick = () => {
        toast({
            title: "Feature not available",
            description: "This is a prototype. This functionality is not yet implemented.",
            variant: "destructive"
        })
    }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight uppercase">Manage Blog</h1>
            <p className="text-muted-foreground">Create, edit, or delete your blog posts.</p>
        </div>
        <Button onClick={handleActionClick}>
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
                {blogData.map((post) => (
                    <TableRow key={post.slug}>
                        <TableCell className="font-medium">{post.title}</TableCell>
                        <TableCell><Badge variant="secondary">{post.category}</Badge></TableCell>
                        <TableCell>{post.author}</TableCell>
                        <TableCell>{post.date}</TableCell>
                        <TableCell className="text-right">
                             <Button variant="ghost" size="icon" onClick={handleActionClick}>
                                <Pencil className="h-4 w-4" />
                             </Button>
                             <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={handleActionClick}>
                                <Trash2 className="h-4 w-4" />
                             </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </div>
    </div>
  )
}
