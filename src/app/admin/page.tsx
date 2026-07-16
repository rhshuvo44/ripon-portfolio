"use client";

import { useQuery } from "@tanstack/react-query";
import { adminApi } from "@/lib/api-admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/shared/skeleton";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import {
  FolderGit2, Code2, Layers, MessageCircle, FileText, Star,
} from "lucide-react";

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/stats"],
    queryFn: () => adminApi.get<any>("/stats"),
    refetchInterval: 30_000,
  });

  const cards = [
    { label: "Projects", value: stats?.projects, icon: FolderGit2, color: "text-signal-500" },
    { label: "Skills", value: stats?.skills, icon: Code2, color: "text-amber-400" },
    { label: "Services", value: stats?.services, icon: Layers, color: "text-blue-400" },
    { label: "Blog Posts", value: stats?.blogs, icon: FileText, color: "text-purple-400" },
    { label: "Unread Messages", value: stats?.unreadMessages, icon: MessageCircle, color: "text-red-400" },
    { label: "Testimonials", value: stats?.testimonials, icon: Star, color: "text-pink-400" },
  ];

  const projectStatusData = [
    { name: "Featured", value: stats?.featuredProjects ?? 0 },
    { name: "Other", value: (stats?.projects ?? 0) - (stats?.featuredProjects ?? 0) },
  ];

  const blogStatusData = [
    { name: "Published", value: stats?.publishedBlogs ?? 0 },
    { name: "Drafts", value: (stats?.blogs ?? 0) - (stats?.publishedBlogs ?? 0) },
  ];

  const COLORS = ["#22c55e", "#94a3b8", "#f59e0b", "#3b82f6", "#a855f7", "#ef4444"];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl mb-1">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview of your portfolio</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label}>
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-sm text-muted-foreground font-mono uppercase tracking-wider">
                  {card.label}
                </CardTitle>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <Skeleton className="h-9 w-16" />
                ) : (
                  <p className={`font-display text-4xl ${card.color}`}>
                    {card.value ?? 0}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: "Total", value: stats?.projects ?? 0 },
                  { name: "Featured", value: stats?.featuredProjects ?? 0 },
                  { name: "Blogs", value: stats?.blogs ?? 0 },
                  { name: "Published", value: stats?.publishedBlogs ?? 0 },
                ]}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#22c55e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
              Content Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Projects", value: stats?.projects ?? 0 },
                      { name: "Skills", value: stats?.skills ?? 0 },
                      { name: "Services", value: stats?.services ?? 0 },
                      { name: "Blogs", value: stats?.blogs ?? 0 },
                      { name: "Testimonials", value: stats?.testimonials ?? 0 },
                      { name: "Messages", value: stats?.messages ?? 0 },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {COLORS.map((color, i) => (
                      <Cell key={i} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {["Projects", "Skills", "Services", "Blogs", "Testimonials", "Messages"].map((name, i) => (
                <div key={name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {name}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
