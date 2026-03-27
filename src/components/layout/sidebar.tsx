"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Diamond,
  LayoutDashboard,
  Users,
  Settings,
  Shield,
  ChevronsLeft,
  ChevronsRight,
  LogOut,
} from "lucide-react";
import { useSidebarStore } from "@/stores/sidebar-store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/users", icon: Users },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Admin", href: "/admin", icon: Shield },
];

function SidebarNavItem({
  item,
  isActive,
  isCollapsed,
}: {
  item: NavItem;
  isActive: boolean;
  isCollapsed: boolean;
}) {
  const Icon = item.icon;

  const linkContent = (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        isActive &&
          "bg-primary/15 text-primary hover:bg-primary/20 hover:text-primary",
        !isActive && "text-sidebar-foreground/70",
        isCollapsed && "justify-center px-2"
      )}
    >
      <Icon
        className={cn(
          "size-5 shrink-0",
          isActive && "text-primary"
        )}
      />
      {!isCollapsed && (
        <span className="truncate">{item.label}</span>
      )}
    </Link>
  );

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger render={<div />}>
          {linkContent}
        </TooltipTrigger>
        <TooltipContent side="right" sideOffset={8}>
          {item.label}
        </TooltipContent>
      </Tooltip>
    );
  }

  return linkContent;
}

function SidebarContent({ isCollapsed }: { isCollapsed: boolean }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div
        className={cn(
          "flex h-14 items-center border-b border-sidebar-border px-4",
          isCollapsed && "justify-center px-2"
        )}
      >
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <Diamond className="size-6 shrink-0 text-primary" />
          {!isCollapsed && (
            <span className="font-heading text-lg font-semibold tracking-tight text-sidebar-foreground">
              Dashboard
            </span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <TooltipProvider delay={0}>
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <SidebarNavItem
                key={item.href}
                item={item}
                isActive={isActive}
                isCollapsed={isCollapsed}
              />
            );
          })}
        </TooltipProvider>
      </nav>

      <Separator className="bg-sidebar-border" />

      {/* User Info */}
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-3",
          isCollapsed && "justify-center px-2"
        )}
      >
        <Avatar size="default">
          <AvatarImage src="/avatars/user.png" alt="User" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        {!isCollapsed && (
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-sidebar-foreground">
              John Doe
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Administrator
            </p>
          </div>
        )}
        {!isCollapsed && (
          <Button variant="ghost" size="icon-sm" className="shrink-0 text-muted-foreground hover:text-sidebar-foreground">
            <LogOut className="size-4" />
            <span className="sr-only">Logout</span>
          </Button>
        )}
      </div>
    </div>
  );
}

export function Sidebar() {
  const { isCollapsed, isMobileOpen, toggle, setMobileOpen } =
    useSidebarStore();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-in-out md:flex",
          isCollapsed ? "w-16" : "w-60"
        )}
      >
        <SidebarContent isCollapsed={isCollapsed} />

        {/* Collapse Toggle */}
        <div className="border-t border-sidebar-border p-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={toggle}
            className={cn(
              "w-full text-muted-foreground hover:text-sidebar-foreground",
              isCollapsed ? "justify-center" : "justify-center"
            )}
          >
            {isCollapsed ? (
              <ChevronsRight className="size-4" />
            ) : (
              <ChevronsLeft className="size-4" />
            )}
            <span className="sr-only">
              {isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            </span>
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar (Sheet Overlay) */}
      <Sheet open={isMobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 bg-sidebar p-0" showCloseButton={false}>
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation menu</SheetTitle>
          </SheetHeader>
          <SidebarContent isCollapsed={false} />
        </SheetContent>
      </Sheet>
    </>
  );
}
