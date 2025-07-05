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
import { portfolioData } from "@/data/portfolio-data"
import Image from "next/image"
import { PlusCircle, Pencil, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function PortfolioAdminPage() {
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
            <h1 className="text-3xl font-bold tracking-tight uppercase">Manage Portfolio</h1>
            <p className="text-muted-foreground">Add, edit, or delete your portfolio items.</p>
        </div>
        <Button onClick={handleActionClick}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Item
        </Button>
      </div>

      <div className="rounded-lg border">
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {portfolioData.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell>
                             <Image
                                src={item.imageUrl}
                                alt={item.title}
                                width={50}
                                height={50}
                                className="rounded-md object-cover"
                            />
                        </TableCell>
                        <TableCell className="font-medium">{item.title}</TableCell>
                        <TableCell><Badge variant="secondary">{item.category}</Badge></TableCell>
                        <TableCell>{item.date}</TableCell>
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
