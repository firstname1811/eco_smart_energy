'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { navigationItems } from '@/app/lib/data';
import { cn } from '@/lib/utils';

export function AppSidebar() {
  const pathname = usePathname();

  const navContent = (isMobile: boolean = false) => (
    <>
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="">EcoCaretaker</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid items-start px-4 text-sm font-medium">
          {navigationItems.map((item) => {
            const linkContent = (
              <div
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
                  pathname === item.href
                    ? 'bg-primary font-semibold text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-primary'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </div>
            );

            if (isMobile) {
              return (
                <SheetTrigger asChild key={item.label}>
                  <Link href={item.href}>{linkContent}</Link>
                </SheetTrigger>
              );
            }

            return (
              <Link key={item.label} href={item.href}>
                {linkContent}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden border-r bg-card md:flex md:w-64 md:flex-col">
        {navContent()}
      </div>

      {/* Mobile Sidebar */}
      <header className="flex h-16 items-center gap-4 border-b bg-card px-6 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shrink-0">
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex w-64 flex-col p-0">
            {navContent(true)}
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <Leaf className="h-6 w-6 text-primary" />
          <span>EcoCaretaker</span>
        </Link>
      </header>
    </>
  );
}
