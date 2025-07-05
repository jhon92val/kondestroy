import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Newspaper, Images, MessageSquareText } from 'lucide-react'
import { portfolioData } from "@/data/portfolio-data"
import { blogData } from "@/data/blog-data"
import Link from "next/link"

export default function AdminDashboardPage() {
    const portfolioCount = portfolioData.length;
    const blogCount = blogData.length;

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight uppercase">Admin Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Admin! Here's an overview of your site.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium uppercase">Portfolio Items</CardTitle>
                        <Images className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{portfolioCount}</div>
                        <p className="text-xs text-muted-foreground">
                            Total items in your portfolio.
                        </p>
                        <Link href="/admin/portfolio" className="text-sm font-medium text-primary hover:underline mt-4 block">Manage Portfolio &rarr;</Link>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium uppercase">Blog Posts</CardTitle>
                        <Newspaper className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{blogCount}</div>
                        <p className="text-xs text-muted-foreground">
                            Total posts on your blog.
                        </p>
                        <Link href="/admin/blog" className="text-sm font-medium text-primary hover:underline mt-4 block">Manage Blog &rarr;</Link>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium uppercase">Site Content</CardTitle>
                        <MessageSquareText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Editable</div>
                         <p className="text-xs text-muted-foreground">
                            Menus, text, and more.
                        </p>
                         <Link href="/admin/site-content" className="text-sm font-medium text-primary hover:underline mt-4 block">Manage Content &rarr;</Link>
                    </CardContent>
                </Card>
            </div>

            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Important Note</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        This is a visual prototype of the admin panel. The "Add", "Edit", and "Delete" functionalities are not connected to a database yet. Any changes made here will not be saved. This panel demonstrates the user interface and workflow for managing your site's content.
                    </CardDescription>
                </CardContent>
            </Card>
        </div>
    )
}
