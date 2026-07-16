"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, User, Code2, Layers, FolderGit2,
  Briefcase, GraduationCap, Award,   MessageSquare, MessageCircle,
  FileText, Search, Settings, LogOut, Menu, X, ChevronRight,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { QueryProvider } from "@/lib/query-provider";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/shared/skeleton";
import { useState } from "react";
import { adminApi } from "@/lib/api-admin";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Profile", href: "/admin/profile", icon: User },
  { label: "Skills", href: "/admin/skills", icon: Code2 },
  { label: "Services", href: "/admin/services", icon: Layers },
  { label: "Projects", href: "/admin/projects", icon: FolderGit2 },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Education", href: "/admin/education", icon: GraduationCap },
  { label: "Certifications", href: "/admin/certifications", icon: Award },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
  { label: "Messages", href: "/admin/messages", icon: MessageCircle },
  { label: "Blog", href: "/admin/blog", icon: FileText },
  { label: "SEO Settings", href: "/admin/seo", icon: Search },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];

function UnreadBadge() {
  const { data: stats } = useQuery({
    queryKey: ["/stats"],
    queryFn: () => adminApi.get<any>("/stats"),
    refetchInterval: 30_000,
  });

  const count = stats?.unreadMessages ?? 0;
  if (count === 0) return null;

  return (
    <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-signal-500 px-1.5 text-[10px] font-semibold text-white leading-none">
      {count > 99 ? "99+" : count}
    </span>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user && pathname !== "/admin/login" && pathname !== "/admin/forgot-password" && pathname !== "/admin/reset-password") {
      router.push("/admin/login");
    }
  }, [user, isLoading, pathname, router]);

  if (pathname === "/admin/login" || pathname === "/admin/forgot-password" || pathname === "/admin/reset-password") return <>{children}</>;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Skeleton className="h-8 w-48" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-200 lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <Link href="/admin" className="font-display text-lg tracking-tight">
              Ripon Hossain
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              const isMessages = item.href === "/admin/messages";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                    isActive
                      ? "bg-signal-500/10 text-signal-500 font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                  {isMessages && <UnreadBadge />}
                  {isActive && !isMessages && <ChevronRight className="h-3.5 w-3.5 ml-auto" />}
                </Link>
              );
            })}
          </nav>

          <div className="p-3 border-t border-border">
            <div className="flex items-center justify-between px-3 py-2 mb-2">
              <div className="text-xs text-muted-foreground">
                <p className="font-medium text-foreground text-sm">{user.name}</p>
                <p>{user.email}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground" onClick={logout}>
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-border flex items-center gap-4 px-6 h-16">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <h2 className="font-display text-lg">
            {navItems.find((n) => n.href === pathname)?.label ?? "Admin"}
          </h2>
          <Link href="/" className="ml-auto text-xs text-muted-foreground hover:text-signal-500 transition-colors">
            View Site →
          </Link>
        </header>
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <QueryProvider>
        <AdminShell>{children}</AdminShell>
      </QueryProvider>
    </AuthProvider>
  );
}
