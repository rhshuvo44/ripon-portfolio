"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdminList, useAdminCreate, useAdminUpdate, useAdminDelete } from "@/hooks/use-admin-data";
import { DataTable } from "@/components/admin/data-table";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";

const seoSchema = z.object({
  page: z.string().min(1, "Page is required"),
  title: z.string().min(1, "Meta title is required"),
  description: z.string().min(1, "Meta description is required"),
  keywords: z.string().optional(),
  ogImage: z.string().optional(),
});

type SEOFormData = z.infer<typeof seoSchema>;

const columns = [
  { key: "page", label: "Page" },
  { key: "title", label: "Meta Title" },
  { key: "description", label: "Meta Description" },
];

export default function AdminSEOPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/seo", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/seo");
  const updateMutation = useAdminUpdate("/seo");
  const deleteMutation = useAdminDelete("/seo");

  const form = useForm<SEOFormData>({
    resolver: zodResolver(seoSchema),
  });

  function resetForm() {
    form.reset({ page: "", title: "", description: "", keywords: "", ogImage: "" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      page: item.page,
      title: item.title,
      description: item.description,
      keywords: (item.keywords || []).join(", "),
      ogImage: item.ogImage || "",
    });
    setShowForm(true);
  }

  async function onSubmit(data: SEOFormData) {
    const payload = {
      ...data,
      keywords: data.keywords ? data.keywords.split(",").map(k => k.trim()).filter(Boolean) : [],
    };
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data: payload });
    } else {
      await createMutation.mutateAsync(payload);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this SEO setting?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit SEO Setting" : "New SEO Setting"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="space-y-1.5">
            <Label>Page</Label>
            <Input {...form.register("page")} placeholder="home, about, contact..." />
          </div>
          <div className="space-y-1.5">
            <Label>Meta Title</Label>
            <Input {...form.register("title")} />
          </div>
          <div className="space-y-1.5">
            <Label>Meta Description</Label>
            <Textarea rows={2} {...form.register("description")} />
          </div>
          <div className="space-y-1.5">
            <Label>Keywords (comma separated)</Label>
            <Input {...form.register("keywords")} />
          </div>
          <div className="space-y-1.5">
            <Label>OG Image URL</Label>
            <Input {...form.register("ogImage")} placeholder="https://..." />
          </div>
          <div className="flex gap-3">
            <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
              {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="SEO Settings" actionLabel="Add SEO Setting" onAction={() => { resetForm(); setShowForm(true); }} />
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
        onEdit={editItem}
        onDelete={handleDelete}
      />
    </div>
  );
}
