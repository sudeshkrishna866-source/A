"use client";

import { usePathname } from 'next/navigation';
import {
  Home,
  Wallet,
  Target,
  Settings,
  CircleHelp,
  List,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/icons';

const useIsActive = (path: string) => {
  const pathname = usePathname();
  // For the root path, we want an exact match.
  if (path === '/') {
    return pathname === path;
  }
  return pathname.startsWith(path);
};

export function AppSidebar() {
  const dashboardActive = useIsActive('/');
  const transactionsActive = useIsActive('/transactions');
  const budgetsActive = useIsActive('/budgets');
  const goalsActive = useIsActive('/goals');

  return (
    <Sidebar variant="inset" collapsible="icon" side="left">
      <SidebarHeader className="items-center">
        <Logo className="size-8 text-primary group-data-[state=collapsed]:ml-1" />
        <h2 className="text-xl font-bold text-primary group-data-[state=collapsed]:hidden">
          FinAI
        </h2>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/"
              isActive={dashboardActive}
              tooltip="Dashboard"
            >
              <Home />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" isActive={transactionsActive} tooltip="Transactions">
              <List />
              <span>Transactions</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" isActive={budgetsActive} tooltip="Budgets">
              <Wallet />
              <span>Budgets</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" isActive={goalsActive} tooltip="Goals">
              <Target />
              <span>Goals</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="gap-4">
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" tooltip="Help">
              <CircleHelp />
              <span>Help</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="#" tooltip="Settings">
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator />
        <div className="flex items-center gap-3 px-2 group-data-[state=collapsed]:justify-center group-data-[state=collapsed]:px-0">
          <Avatar className="size-9">
            <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User Avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[state=collapsed]:hidden">
            <span className="text-sm font-semibold text-sidebar-foreground">
              Alex Doe
            </span>
            <span className="text-xs text-sidebar-foreground/70">
              alex.doe@school.edu
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
