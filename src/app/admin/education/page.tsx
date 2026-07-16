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

const educationSchema = z.object({
  degree: z.string().min(1, "Degree is required"),
  institution: z.string().min(1, "Institution is required"),
  location: z.string().min(1, "Location is required"),
  year: z.string().min(1, "Year is required"),
  description: z.string().optional(),
});

type EducationForm = z.infer<typeof educationSchema>;

const columns = [
  { key: "degree", label: "Degree" },
  { key: "institution", label: "Institution" },
  { key: "year", label: "Year" },
];

export default function EducationPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/education", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/education");
  const updateMutation = useAdminUpdate("/education");
  const deleteMutation = useAdminDelete("/education");

  const form = useForm<EducationForm>({
    resolver: zodResolver(educationSchema),
  });

  function resetForm() {
    form.reset({ degree: "", institution: "", location: "", year: "", description: "" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      degree: item.degree,
      institution: item.institution,
      location: item.location,
      year: item.year,
      description: item.description || "",
    });
    setShowForm(true);
  }

  async function onSubmit(data: EducationForm) {
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this education entry?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Education" : "New Education"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="space-y-1.5">
            <Label>Degree</Label>
            <Input {...form.register("degree")} />
          </div>
          <div className="space-y-1.5">
            <Label>Institution</Label>
            <Input {...form.register("institution")} />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Location</Label>
              <Input {...form.register("location")} />
            </div>
            <div className="space-y-1.5">
              <Label>Year</Label>
              <Input {...form.register("year")} />
            </div>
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
      <PageHeader title="Education" actionLabel="Add Education" onAction={() => { resetForm(); setShowForm(true); }} />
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
