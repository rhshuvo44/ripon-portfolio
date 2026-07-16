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

const serviceSchema = z.object({
  index: z.string().min(1, "Index is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().min(1, "Icon is required"),
});

type ServiceForm = z.infer<typeof serviceSchema>;

const columns = [
  { key: "index", label: "Index" },
  { key: "title", label: "Title" },
  { key: "icon", label: "Icon" },
  { key: "description", label: "Description", render: (v: string) => v?.slice(0, 60) + "…" },
];

export default function ServicesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/services", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/services");
  const updateMutation = useAdminUpdate("/services");
  const deleteMutation = useAdminDelete("/services");

  const form = useForm<ServiceForm>({
    resolver: zodResolver(serviceSchema),
  });

  function resetForm() {
    form.reset({ index: "", title: "", description: "", icon: "" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({ index: item.index, title: item.title, description: item.description, icon: item.icon });
    setShowForm(true);
  }

  async function onSubmit(data: ServiceForm) {
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this service?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Service" : "New Service"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="space-y-1.5">
            <Label>Index</Label>
            <Input {...form.register("index")} />
          </div>
          <div className="space-y-1.5">
            <Label>Title</Label>
            <Input {...form.register("title")} />
          </div>
          <div className="space-y-1.5">
            <Label>Icon Key</Label>
            <Input {...form.register("icon")} />
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea rows={3} {...form.register("description")} />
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
      <PageHeader title="Services" actionLabel="Add Service" onAction={() => { resetForm(); setShowForm(true); }} />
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
