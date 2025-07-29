
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Newspaper, Images, Settings, Home, LogOut } from 'lucide-react';
import Image from 'next/image';
import { I18nProvider, useI18n } from '@/components/i18n-provider';
import { LanguageSwitcher } from '@/components/language-switcher';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';

function AdminNav() {
  const pathname = usePathname();
  const { t } = useI18n();

  const adminNavLinks = [
    { href: '/admin', label: t('Admin.nav.dashboard'), icon: LayoutDashboard },
    { href: '/admin/portfolio', label: t('Admin.nav.portfolio'), icon: Images },
    { href: '/admin/blog', label: t('Admin.nav.blog'), icon: Newspaper },
    { href: '/admin/site-content', label: t('Admin.nav.siteContent'), icon: Settings },
  ];

  return (
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center">
                <Image src="/logo.svg" alt="Konde Portfolio" width={120} height={15} />
            </Link>
            <SidebarTrigger className="ml-auto" />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {adminNavLinks.map((link) => (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/admin')}
                  tooltip={{
                    children: link.label,
                  }}
                >
                  <Link href={link.href}>
                    <link.icon />
                    <span>{link.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
             <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  tooltip={{
                    children: t('Admin.nav.backToSite'),
                  }}
                >
                  <Link href="/">
                    <Home />
                    <span>{t('Admin.nav.backToSite')}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <div className='flex flex-col gap-2 items-center'>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                        onClick={() => signOut({ callbackUrl: '/login' })}
                        tooltip={{ children: 'Sign Out' }}
                        >
                        <LogOut />
                        <span>Sign Out</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <LanguageSwitcher />
            </div>
        </SidebarFooter>
      </Sidebar>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <SidebarProvider>
        <AdminNav />
        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
    </I18nProvider>
  );
}
