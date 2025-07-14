
'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Newspaper, Images, MessageSquareText } from 'lucide-react'
import Link from "next/link"
import { useEffect, useState } from "react";
import { useI18n } from "@/components/i18n-provider";

export default function AdminDashboardPage() {
    const { t } = useI18n();
    const [portfolioCount, setPortfolioCount] = useState(0);
    const [blogCount, setBlogCount] = useState(0);

    useEffect(() => {
        async function fetchData() {
            try {
                const portfolioRes = await fetch('/api/portfolio');
                const portfolioData = await portfolioRes.json();
                setPortfolioCount(portfolioData.length);

                const blogRes = await fetch('/api/blog');
                const blogData = await blogRes.json();
                setBlogCount(blogData.length);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            }
        }
        fetchData();
    }, []);

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight uppercase">{t('Admin.Dashboard.title')}</h1>
                <p className="text-muted-foreground">{t('Admin.Dashboard.description')}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium uppercase">{t('Admin.Dashboard.portfolioCardTitle')}</CardTitle>
                        <Images className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{portfolioCount}</div>
                        <p className="text-xs text-muted-foreground">
                            {t('Admin.Dashboard.portfolioCardDescription')}
                        </p>
                        <Link href="/admin/portfolio" className="text-sm font-medium text-primary hover:underline mt-4 block">{t('Admin.Dashboard.managePortfolioLink')} &rarr;</Link>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium uppercase">{t('Admin.Dashboard.blogCardTitle')}</CardTitle>
                        <Newspaper className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{blogCount}</div>
                        <p className="text-xs text-muted-foreground">
                            {t('Admin.Dashboard.blogCardDescription')}
                        </p>
                        <Link href="/admin/blog" className="text-sm font-medium text-primary hover:underline mt-4 block">{t('Admin.Dashboard.manageBlogLink')} &rarr;</Link>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium uppercase">{t('Admin.Dashboard.contentCardTitle')}</CardTitle>
                        <MessageSquareText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{t('Admin.Dashboard.contentCardEditable')}</div>
                         <p className="text-xs text-muted-foreground">
                            {t('Admin.Dashboard.contentCardDescription')}
                        </p>
                         <Link href="/admin/site-content" className="text-sm font-medium text-primary hover:underline mt-4 block">{t('Admin.Dashboard.manageContentLink')} &rarr;</Link>
                    </CardContent>
                </Card>
            </div>

            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>{t('Admin.Dashboard.nextStepsCardTitle')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription>
                        {t('Admin.Dashboard.nextStepsCardDescription')}
                    </CardDescription>
                </CardContent>
            </Card>
        </div>
    )
}
