"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Plus,
  User,
  Shield,
  Palette,
  Building,
  CheckCircle2,
  Clock,
  AlertTriangle
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider, 
  SidebarTrigger,
  SidebarInset
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Users, label: "Vendors", href: "/vendors" },
  { icon: FileText, label: "Contracts", href: "/contracts" },
  { icon: MessageSquare, label: "Engagement", href: "/engagement" },
  { icon: BarChart3, label: "Performance", href: "/performance" },
];

const mockNotifications = [
  { id: 1, title: "New Vendor Registered", desc: "Quantum Leap AI added to database", time: "5m ago", icon: CheckCircle2, color: "text-green-500" },
  { id: 2, title: "Contract Expiring", desc: "Swift Logistics MSA expires in 12 days", time: "2h ago", icon: Clock, color: "text-amber-500" },
  { id: 3, title: "Security Alert", desc: "Failed login attempt from unknown IP", time: "1d ago", icon: AlertTriangle, color: "text-red-500" },
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [notifications, setNotifications] = useState(mockNotifications);

  const handleClearNotifications = () => {
    setNotifications([]);
    toast({
      title: "Notifications cleared",
      description: "All alerts have been removed.",
    });
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar variant="inset" className="border-r border-border">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                V
              </div>
              <span>VendorVerse</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="px-3">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="h-11 px-4"
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-secondary/30">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate">Admin User</p>
                <p className="text-xs text-muted-foreground truncate">procurement@vverse.com</p>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col flex-1 overflow-hidden">
          <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
              <SidebarTrigger />
              <div className="relative w-full hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  placeholder="Search vendors, contracts or RFQs..." 
                  className="w-full pl-10 pr-4 h-9 bg-secondary/20 border-none rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative h-9 w-9">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    {notifications.length > 0 && (
                      <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-background"></span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 p-0">
                  <div className="p-4 border-b flex items-center justify-between">
                    <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
                    {notifications.length > 0 && (
                      <button 
                        onClick={handleClearNotifications}
                        className="text-[10px] text-primary hover:underline font-bold uppercase tracking-wider"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map((n) => (
                        <DropdownMenuItem key={n.id} className="p-4 items-start gap-3 cursor-default focus:bg-secondary/20">
                          <div className={`mt-1 h-8 w-8 rounded-full bg-secondary/50 flex items-center justify-center shrink-0`}>
                            <n.icon className={`h-4 w-4 ${n.color}`} />
                          </div>
                          <div className="flex-1 space-y-1">
                            <p className="text-sm font-semibold leading-none">{n.title}</p>
                            <p className="text-xs text-muted-foreground leading-snug">{n.desc}</p>
                            <p className="text-[10px] text-muted-foreground pt-1">{n.time}</p>
                          </div>
                        </DropdownMenuItem>
                      ))
                    ) : (
                      <div className="py-10 text-center text-muted-foreground">
                        <CheckCircle2 className="h-10 w-10 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No new notifications</p>
                      </div>
                    )}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Settings className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Settings</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <User className="h-4 w-4" /> Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Building className="h-4 w-4" /> Organization
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Shield className="h-4 w-4" /> Security & Privacy
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Palette className="h-4 w-4" /> Appearance
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive gap-2 cursor-pointer">
                    <LogOut className="h-4 w-4" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button asChild className="ml-2 gap-2 h-9 bg-primary hover:bg-primary/90">
                <Link href="/vendors?action=register">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Vendor</span>
                </Link>
              </Button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
            <div className="max-w-7xl mx-auto animate-fade-in">
              {children}
            </div>
          </main>
        </SidebarInset>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}
