'use client';
import type { PropsWithChildren } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FlameKindling,
  ClipboardList,
  Settings,
  MapPin,
  LogOut,
  User,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const menuItems = [
  { href: '/dashboard', label: 'Locais', icon: MapPin, startsWith: '/dashboard/inspection' },
  { href: '/dashboard/inspections', label: 'Inspeções', icon: ClipboardList },
  { href: '/dashboard/settings', label: 'Configurações', icon: Settings },
];

export default function DashboardLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  const getTitleForPath = (path: string): string => {
    if (path === '/dashboard') return 'Locais de Inspeção';
    if (path.startsWith('/dashboard/inspection')) return 'Realizar Inspeção';
    if (path.startsWith('/dashboard/inspections')) return 'Inspeções Realizadas';
    if (path.startsWith('/dashboard/settings')) return 'Configurações';
    return 'Dashboard';
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
              <div className="rounded-md bg-primary/10 p-2">
                <FlameKindling className="size-7 text-primary" />
              </div>
              <h1 className="font-headline text-2xl font-bold text-primary">FireCheck</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href || (item.startsWith && pathname.startsWith(item.startsWith))}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="space-y-2">
            <SidebarMenu>
              <SidebarMenuItem>
                 <SidebarMenuButton asChild tooltip="Sair">
                    <Link href="/login">
                      <LogOut />
                      <span>Sair</span>
                    </Link>
                  </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
             <div className="flex items-center gap-3 p-2 rounded-md border">
                <Avatar>
                    <AvatarImage src="https://placehold.co/40x40.png" alt="Avatar do usuário" data-ai-hint="user avatar" />
                    <AvatarFallback>IC</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold">Inspetor Chefe</span>
                    <span className="text-xs text-muted-foreground">chefe@empresa.com</span>
                </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="md:hidden" />
              <h2 className="font-headline text-xl font-semibold">
                {getTitleForPath(pathname)}
              </h2>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
