'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { PlusCircle, Feather } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';

export function AppHeader() {
  const { isMobile } = useSidebar();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-sidebar/70 px-4 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-4">
        {isMobile && <SidebarTrigger />}
        <Link href="/" className="flex items-center gap-2">
          <Feather className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">RajDynamics Hub</span>
        </Link>
      </div>
      <Button asChild>
        <Link href="/articles/new">
          <PlusCircle className="mr-2 h-4 w-4" />
          New Article
        </Link>
      </Button>
    </header>
  );
}
