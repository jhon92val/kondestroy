'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import esTranslations from '@/data/es.json';
import enTranslations from '@/data/en.json';
import { useI18n } from "@/components/i18n-provider";

export default function SiteContentAdminPage() {
    const { toast } = useToast();
    const { t } = useI18n();

    const handleSaveClick = () => {
        toast({
            title: t('Admin.SiteContent.notAvailableTitle'),
            description: t('Admin.SiteContent.notAvailableDescription'),
            variant: "destructive"
        });
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight uppercase">{t('Admin.SiteContent.title')}</h1>
                <p className="text-muted-foreground">{t('Admin.SiteContent.description')}</p>
            </div>

            <Tabs defaultValue="homepage" className="w-full">
                <TabsList>
                    <TabsTrigger value="homepage">{t('Admin.SiteContent.tabHomepage')}</TabsTrigger>
                    <TabsTrigger value="about">{t('Admin.SiteContent.tabAbout')}</TabsTrigger>
                    <TabsTrigger value="header-footer">{t('Admin.SiteContent.tabHeaderFooter')}</TabsTrigger>
                </TabsList>

                <TabsContent value="homepage">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('Admin.SiteContent.homepageTitle')}</CardTitle>
                            <CardDescription>{t('Admin.SiteContent.homepageDescription')}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="carousel-slide1-es">Carousel Slide 1 (ES)</Label>
                                    <Input id="carousel-slide1-es" defaultValue={esTranslations.HomePage.carousel.slide1.join(', ')} />
                                </div>
                                <div>
                                    <Label htmlFor="carousel-slide1-en">Carousel Slide 1 (EN)</Label>
                                    <Input id="carousel-slide1-en" defaultValue={enTranslations.HomePage.carousel.slide1.join(', ')} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="contact-title-es">Contact Section Title (ES)</Label>
                                    <Input id="contact-title-es" defaultValue={esTranslations.HomeContactSection.mainTitle} />
                                </div>
                                <div>
                                    <Label htmlFor="contact-title-en">Contact Section Title (EN)</Label>
                                    <Input id="contact-title-en" defaultValue={enTranslations.HomeContactSection.mainTitle} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="contact-desc-es">Contact Section Description (ES)</Label>
                                    <Textarea id="contact-desc-es" defaultValue={esTranslations.HomeContactSection.description} />
                                </div>
                                <div>
                                    <Label htmlFor="contact-desc-en">Contact Section Description (EN)</Label>
                                    <Textarea id="contact-desc-en" defaultValue={enTranslations.HomeContactSection.description} />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleSaveClick} className="ml-auto">{t('Admin.SiteContent.saveHomepageButton')}</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="about">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('Admin.SiteContent.aboutTitle')}</CardTitle>
                            <CardDescription>{t('Admin.SiteContent.aboutDescription')}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="about-statement-es">Artist Statement (ES)</Label>
                                    <Textarea id="about-statement-es" rows={5} defaultValue={esTranslations.AboutPage.artistStatementText} />
                                </div>
                                <div>
                                    <Label htmlFor="about-statement-en">Artist Statement (EN)</Label>
                                    <Textarea id="about-statement-en" rows={5} defaultValue={enTranslations.AboutPage.artistStatementText} />
                                </div>
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="about-bio-es">Biography (ES)</Label>
                                    <Textarea id="about-bio-es" rows={5} defaultValue={esTranslations.AboutPage.biographyText} />
                                </div>
                                <div>
                                    <Label htmlFor="about-bio-en">Biography (EN)</Label>
                                    <Textarea id="about-bio-en" rows={5} defaultValue={enTranslations.AboutPage.biographyText} />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleSaveClick} className="ml-auto">{t('Admin.SiteContent.saveAboutButton')}</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="header-footer">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('Admin.SiteContent.headerFooterTitle')}</CardTitle>
                            <CardDescription>{t('Admin.SiteContent.headerFooterDescription')}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="header-work-es">Work Link (ES)</Label>
                                    <Input id="header-work-es" defaultValue={esTranslations.Header.work} />
                                </div>
                                <div>
                                    <Label htmlFor="header-work-en">Work Link (EN)</Label>
                                    <Input id="header-work-en" defaultValue={enTranslations.Header.work} />
                                </div>
                             </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="footer-desc-es">Footer Description (ES)</Label>
                                    <Textarea id="footer-desc-es" defaultValue={esTranslations.Footer.description} />
                                </div>
                                <div>
                                    <Label htmlFor="footer-desc-en">Footer Description (EN)</Label>
                                    <Textarea id="footer-desc-en" defaultValue={enTranslations.Footer.description} />
                                </div>
                             </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleSaveClick} className="ml-auto">{t('Admin.SiteContent.saveHeaderFooterButton')}</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
