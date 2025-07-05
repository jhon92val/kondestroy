
"use client"

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { useI18n } from './i18n-provider';
import { LanguageSwitcher } from './language-switcher';

export function Header() {
  const pathname = usePathname();
  const { t } = useI18n();

  const navLinks = [
    { href: '/work', label: t('Header.work') },
    { href: '/about', label: t('Header.about') },
    { href: '/blog', label: t('Header.blog') },
    { href: '/upload', label: t('Header.upload') },
  ];

  const commonLogo = (
    <Link href="/" className="flex items-center">
      <Image src="/logo.svg" alt="Konde Portfolio" width={160} height={19} />
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-3">
      <div className="container flex items-center justify-between">
        
        {/* Logo */}
        {commonLogo}
        
        <div className="flex items-center gap-2">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-3 py-2 transition-colors uppercase',
                  pathname === link.href || (link.href === '/blog' && pathname.startsWith('/blog')) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {link.label}
                {(pathname === link.href || (link.href === '/blog' && pathname.startsWith('/blog'))) && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    layoutId="underline"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <LanguageSwitcher />

          {/* Mobile Navigation Trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader className="sr-only">
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="grid gap-6 text-lg font-medium pt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'transition-colors hover:text-primary uppercase',
                        pathname === link.href || (link.href === '/blog' && pathname.startsWith('/blog')) ? 'text-foreground' : 'text-muted-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

      </div>
    </header>
  );
}
