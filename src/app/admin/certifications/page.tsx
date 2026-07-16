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
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";

const certSchema = z.object({
  title: z.string().min(1, "Title is required"),
  organization: z.string().min(1, "Organization is required"),
  date: z.string().min(1, "Date is required"),
  image: z.string().min(1, "Image is required"),
  credentialUrl: z.string().optional(),
});

type CertForm = z.infer<typeof certSchema>;

const columns = [
  { key: "title", label: "Title" },
  { key: "organization", label: "Organization" },
  { key: "date", label: "Date" },
];

export default function CertificationsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/certifications", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/certifications");
  const updateMutation = useAdminUpdate("/certifications");
  const deleteMutation = useAdminDelete("/certifications");

  const form = useForm<CertForm>({
    resolver: zodResolver(certSchema),
  });

  function resetForm() {
    form.reset({ title: "", organization: "", date: "", image: "", credentialUrl: "" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      title: item.title,
      organization: item.organization,
      date: item.date,
      image: item.image,
      credentialUrl: item.credentialUrl || "",
    });
    setShowForm(true);
  }

  async function onSubmit(data: CertForm) {
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this certification?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Certification" : "New Certification"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Title</Label>
              <Input {...form.register("title")} />
            </div>
            <div className="space-y-1.5">
              <Label>Organization</Label>
              <Input {...form.register("organization")} />
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input {...form.register("date")} />
            </div>
            <div className="space-y-1.5">
              <Label>Credential URL</Label>
              <Input {...form.register("credentialUrl")} placeholder="https://..." />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Image</Label>
            <ImageUpload
              value={form.watch("image")}
              onChange={(url) => form.setValue("image", url)}
            />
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
      <PageHeader title="Certifications" actionLabel="Add Certification" onAction={() => { resetForm(); setShowForm(true); }} />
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
