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
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const skillSchema = z.object({
  name: z.string().min(1, "Name is required"),
  level: z.number().int().min(0).max(100),
  category: z.string().min(1, "Category is required"),
  icon: z.string().min(1, "Icon is required"),
});

type SkillForm = z.infer<typeof skillSchema>;

const columns = [
  { key: "name", label: "Name" },
  { key: "category", label: "Category" },
  { key: "level", label: "Level", render: (v: number) => `${v}%` },
  { key: "icon", label: "Icon" },
];

export default function SkillsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/skills", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/skills");
  const updateMutation = useAdminUpdate("/skills");
  const deleteMutation = useAdminDelete("/skills");

  const form = useForm<SkillForm>({
    resolver: zodResolver(skillSchema),
  });

  function resetForm() {
    form.reset({ name: "", level: 80, category: "Frontend", icon: "react" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      name: item.name,
      level: item.level,
      category: item.category,
      icon: item.icon,
    });
    setShowForm(true);
  }

  async function onSubmit(data: SkillForm) {
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this skill?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Skill" : "New Skill"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="space-y-1.5">
            <Label>Name</Label>
            <Input {...form.register("name")} />
            {form.formState.errors.name && <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Level (0-100)</Label>
            <Input type="number" min={0} max={100} {...form.register("level")} />
            {form.formState.errors.level && <p className="text-xs text-red-500">{form.formState.errors.level.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Category</Label>
            <select {...form.register("category")} className="flex h-12 w-full rounded-lg border border-border bg-background/40 px-4 py-2 text-sm">
              <option>Frontend</option>
              <option>Backend</option>
              <option>Database</option>
              <option>DevOps & Tools</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label>Icon Key</Label>
            <Input {...form.register("icon")} />
          </div>
          <div className="flex gap-3">
            <Button type="submit" className="rounded-full" disabled={createMutation.isPending || updateMutation.isPending}>
              {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save"}
            </Button>
            <Button type="button" variant="ghost" className="rounded-full" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Skills" actionLabel="Add Skill" onAction={() => { resetForm(); setShowForm(true); }} />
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
        searchPlaceholder="Search skills..."
      />
    </div>
  );
}
