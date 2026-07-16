"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdminList, useAdminCreate, useAdminUpdate, useAdminDelete } from "@/hooks/use-admin-data";
import { DataTable } from "@/components/admin/data-table";
import { ImageUpload } from "@/components/admin/image-upload";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().min(1, "Long description is required"),
  image: z.string().min(1, "Image is required"),
  liveUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  year: z.string().min(1, "Year is required"),
  status: z.string().optional(),
  tags: z.string().optional(),
  featured: z.boolean().optional(),
});

type ProjectForm = z.infer<typeof projectSchema>;

const columns = [
  { key: "title", label: "Title" },
  { key: "status", label: "Status" },
  { key: "year", label: "Year" },
  { key: "featured", label: "Featured", render: (v: boolean) => v ? "★" : "—" },
];

export default function ProjectsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/projects", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/projects");
  const updateMutation = useAdminUpdate("/projects");
  const deleteMutation = useAdminDelete("/projects");

  const form = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
  });

  function resetForm() {
    form.reset({ title: "", description: "", longDescription: "", image: "", liveUrl: "", githubUrl: "", year: "", status: "Completed", tags: "", featured: false });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      title: item.title,
      description: item.description,
      longDescription: item.longDescription,
      image: item.image,
      liveUrl: item.liveUrl || "",
      githubUrl: item.githubUrl || "",
      year: item.year,
      status: item.status || "Completed",
      tags: (item.tags || []).join(", "),
      featured: item.featured || false,
    });
    setShowForm(true);
  }

  async function onSubmit(data: ProjectForm) {
    const payload = {
      ...data,
      tags: data.tags ? data.tags.split(",").map(t => t.trim()).filter(Boolean) : [],
      featured: data.featured || false,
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
    if (!confirm("Delete this project?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Project" : "New Project"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Title</Label>
              <Input {...form.register("title")} />
            </div>
            <div className="space-y-1.5">
              <Label>Year</Label>
              <Input {...form.register("year")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Image</Label>
            <ImageUpload
              value={form.watch("image")}
              onChange={(url) => form.setValue("image", url)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea rows={2} {...form.register("description")} />
          </div>
          <div className="space-y-1.5">
            <Label>Long Description</Label>
            <Textarea rows={4} {...form.register("longDescription")} />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Live URL</Label>
              <Input {...form.register("liveUrl")} placeholder="https://..." />
            </div>
            <div className="space-y-1.5">
              <Label>GitHub URL</Label>
              <Input {...form.register("githubUrl")} placeholder="https://..." />
            </div>
            <div className="space-y-1.5">
              <Label>Status</Label>
              <select {...form.register("status")} className="flex h-12 w-full rounded-lg border border-border bg-background/40 px-4 py-2 text-sm">
                <option>Completed</option>
                <option>Active</option>
                <option>In Progress</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Tags (comma separated)</Label>
              <Input {...form.register("tags")} placeholder="react, nextjs" />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...form.register("featured")} className="rounded border-border" />
            Featured project
          </label>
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
      <PageHeader title="Projects" actionLabel="Add Project" onAction={() => { resetForm(); setShowForm(true); }} />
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
        searchPlaceholder="Search projects..."
      />
    </div>
  );
}
