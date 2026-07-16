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

const experienceSchema = z.object({
  role: z.string().min(1, "Role is required"),
  company: z.string().min(1, "Company is required"),
  location: z.string().min(1, "Location is required"),
  type: z.string().min(1, "Type is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  responsibilities: z.string().optional(),
  technologies: z.string().optional(),
});

type ExperienceForm = z.infer<typeof experienceSchema>;

const columns = [
  { key: "role", label: "Role" },
  { key: "company", label: "Company" },
  { key: "startDate", label: "Start" },
  { key: "endDate", label: "End" },
];

export default function ExperiencePage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/experience", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/experience");
  const updateMutation = useAdminUpdate("/experience");
  const deleteMutation = useAdminDelete("/experience");

  const form = useForm<ExperienceForm>({
    resolver: zodResolver(experienceSchema),
  });

  function resetForm() {
    form.reset({ role: "", company: "", location: "", type: "", startDate: "", endDate: "", responsibilities: "", technologies: "" });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      role: item.role,
      company: item.company,
      location: item.location,
      type: item.type,
      startDate: item.startDate,
      endDate: item.endDate,
      responsibilities: (item.responsibilities || []).join("\n"),
      technologies: (item.technologies || []).join(", "),
    });
    setShowForm(true);
  }

  async function onSubmit(data: ExperienceForm) {
    const payload = {
      ...data,
      responsibilities: data.responsibilities ? data.responsibilities.split("\n").filter(Boolean) : [],
      technologies: data.technologies ? data.technologies.split(",").map(t => t.trim()).filter(Boolean) : [],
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
    if (!confirm("Delete this experience entry?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Experience" : "New Experience"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Input {...form.register("role")} />
            </div>
            <div className="space-y-1.5">
              <Label>Company</Label>
              <Input {...form.register("company")} />
            </div>
            <div className="space-y-1.5">
              <Label>Location</Label>
              <Input {...form.register("location")} />
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Input {...form.register("type")} />
            </div>
            <div className="space-y-1.5">
              <Label>Start Date</Label>
              <Input {...form.register("startDate")} />
            </div>
            <div className="space-y-1.5">
              <Label>End Date</Label>
              <Input {...form.register("endDate")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Responsibilities (one per line)</Label>
            <Textarea rows={4} {...form.register("responsibilities")} />
          </div>
          <div className="space-y-1.5">
            <Label>Technologies (comma separated)</Label>
            <Input {...form.register("technologies")} />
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
      <PageHeader title="Experience" actionLabel="Add Experience" onAction={() => { resetForm(); setShowForm(true); }} />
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
