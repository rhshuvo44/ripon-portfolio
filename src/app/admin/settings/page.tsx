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

const settingsSchema = z.object({
  key: z.string().min(1, "Key is required"),
  value: z.string().min(1, "Value is required"),
  description: z.string().optional(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

const columns = [
  { key: "key", label: "Key" },
  { key: "value", label: "Value", render: (v: any) => typeof v === "string" ? v : JSON.stringify(v) },
  { key: "description", label: "Description" },
];

export default function AdminSettingsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/settings", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/settings");
  const updateMutation = useAdminUpdate("/settings");
  const deleteMutation = useAdminDelete("/settings");

  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
  });

  function resetForm() {
    form.reset({ key: "", value: "", description: "" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      key: item.key,
      value: typeof item.value === "object" ? JSON.stringify(item.value) : String(item.value ?? ""),
      description: item.description || "",
    });
    setShowForm(true);
  }

  async function onSubmit(data: SettingsFormData) {
    let value: any = data.value;
    try { value = JSON.parse(value); } catch {}
    const payload = { ...data, value };
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data: payload });
    } else {
      await createMutation.mutateAsync(payload);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this setting?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Setting" : "New Setting"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="space-y-1.5">
            <Label>Key</Label>
            <Input {...form.register("key")} placeholder="site_name, social_links..." />
          </div>
          <div className="space-y-1.5">
            <Label>Value</Label>
            <Input {...form.register("value")} placeholder="String or JSON" />
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea rows={2} {...form.register("description")} />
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
      <PageHeader title="Site Settings" actionLabel="Add Setting" onAction={() => { resetForm(); setShowForm(true); }} />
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
