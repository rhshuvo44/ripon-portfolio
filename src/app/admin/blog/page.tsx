"use client";

import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { adminApi } from "@/lib/api-admin";
import { RichEditor } from "@/components/admin/rich-editor";
import { ImageUpload } from "@/components/admin/image-upload";
import { DataTable } from "@/components/admin/data-table";
import { PageHeader } from "@/components/admin/page-header";
import { Plus, ArrowLeft } from "lucide-react";

const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  image: z.string().optional(),
  tags: z.string().optional(),
  published: z.boolean().optional(),
});

type BlogForm = z.infer<typeof blogSchema>;

const columns = [
  { key: "title", label: "Title" },
  { key: "excerpt", label: "Excerpt" },
  { key: "published", label: "Status", render: (v: boolean) => (
    <span className={`text-xs px-2 py-0.5 rounded-full ${v ? "bg-signal-500/20 text-signal-500" : "bg-muted text-muted-foreground"}`}>
      {v ? "Published" : "Draft"}
    </span>
  )},
  { key: "createdAt", label: "Date", render: (v: string) => new Date(v).toLocaleDateString() },
];

export default function AdminBlogPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["/blog", String(page), search],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), limit: "10" });
      if (search) params.set("search", search);
      return adminApi.get<any>(`/blog?${params}`);
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => adminApi.post("/blog", data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/blog"] }),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => adminApi.put(`/blog/${id}`, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/blog"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => adminApi.delete(`/blog/${id}`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/blog"] }),
  });

  const form = useForm<BlogForm>({
    resolver: zodResolver(blogSchema),
    defaultValues: { title: "", excerpt: "", content: "", image: "", tags: "", published: false },
  });

  function resetForm() {
    form.reset({ title: "", excerpt: "", content: "", image: "", tags: "", published: false });
    setEditing(null);
  }

  function editBlog(blog: any) {
    setEditing(blog);
    form.reset({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      image: blog.image || "",
      tags: (blog.tags || []).join(", "),
      published: blog.published,
    });
    setShowForm(true);
  }

  async function onSubmit(data: BlogForm) {
    const payload = {
      ...data,
      image: data.image || undefined,
      tags: data.tags ? data.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
      published: data.published || false,
    };
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id, data: payload });
    } else {
      await createMutation.mutateAsync(payload);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this blog post?")) return;
    await deleteMutation.mutateAsync(item._id);
  }

  if (showForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Post" : "New Post"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Post Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Title</Label>
                <Input {...form.register("title")} />
              </div>
              <div className="space-y-1.5">
                <Label>Excerpt</Label>
                <Textarea rows={2} {...form.register("excerpt")} />
              </div>
              <div className="space-y-1.5">
                <Label>Image</Label>
                <ImageUpload
                  value={form.watch("image")}
                  onChange={(url) => form.setValue("image", url)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Tags (comma separated)</Label>
                <Input {...form.register("tags")} placeholder="react, nextjs" />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={form.watch("published")}
                  onCheckedChange={(v) => form.setValue("published", v)}
                />
                <Label>Published</Label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Content</CardTitle>
            </CardHeader>
            <CardContent>
              <RichEditor
                content={form.watch("content")}
                onChange={(html) => form.setValue("content", html)}
              />
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
              {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save"}
            </Button>
            <Button variant="outline" type="button" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Blog Posts" actionLabel="New Post" onAction={() => { resetForm(); setShowForm(true); }} />
      <DataTable
        columns={columns}
        data={data?.data ?? []}
        total={data?.total ?? 0}
        page={page}
        limit={10}
        loading={isLoading}
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        onPageChange={setPage}
        onEdit={editBlog}
        onDelete={handleDelete}
        searchPlaceholder="Search posts..."
      />
    </div>
  );
}
