"use client"
import { Github, Twitter, Dribbble } from 'lucide-react';
import Link from 'next/link';
import { useI18n } from './i18n-provider';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
        <p>{t('Footer.copyright', { year: new Date().getFullYear() })}</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <Link href="#" aria-label="Twitter" className="hover:text-foreground transition-colors">
            <Twitter className="h-5 w-5" />
          </Link>
          <Link href="#" aria-label="GitHub" className="hover:text-foreground transition-colors">
            <Github className="h-5 w-5" />
          </Link>
          <Link href="#" aria-label="Dribbble" className="hover:text-foreground transition-colors">
            <Dribbble className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
