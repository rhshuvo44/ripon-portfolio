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
import { ArrowLeft } from "lucide-react";

const testimonialSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().min(1, "Role is required"),
  company: z.string().min(1, "Company is required"),
  avatar: z.string().min(1, "Avatar is required"),
  review: z.string().min(1, "Review is required"),
  rating: z.number().int().min(1).max(5),
});

type TestimonialForm = z.infer<typeof testimonialSchema>;

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "company", label: "Company" },
  { key: "rating", label: "Rating", render: (v: number) => "★".repeat(v) },
];

export default function TestimonialsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data, isLoading } = useAdminList("/testimonials", { page: String(page), limit: "10", search });
  const createMutation = useAdminCreate("/testimonials");
  const updateMutation = useAdminUpdate("/testimonials");
  const deleteMutation = useAdminDelete("/testimonials");

  const form = useForm<TestimonialForm>({
    resolver: zodResolver(testimonialSchema),
  });

  function resetForm() {
    form.reset({ name: "", role: "", company: "", avatar: "", review: "", rating: 5 });
    setEditing(null);
  }

  function editItem(item: any) {
    setEditing(item);
    form.reset({
      name: item.name,
      role: item.role,
      company: item.company,
      avatar: item.avatar,
      review: item.review,
      rating: item.rating,
    });
    setShowForm(true);
  }

  async function onSubmit(data: TestimonialForm) {
    if (editing) {
      await updateMutation.mutateAsync({ id: editing._id || editing.id, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setShowForm(false);
    resetForm();
  }

  async function handleDelete(item: any) {
    if (!confirm("Delete this testimonial?")) return;
    await deleteMutation.mutateAsync(item._id || item.id);
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setShowForm(false); resetForm(); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">{editing ? "Edit Testimonial" : "New Testimonial"}</h2>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Name</Label>
              <Input {...form.register("name")} />
            </div>
            <div className="space-y-1.5">
              <Label>Rating (1-5)</Label>
              <Input type="number" min={1} max={5} {...form.register("rating")} />
            </div>
            <div className="space-y-1.5">
              <Label>Role</Label>
              <Input {...form.register("role")} />
            </div>
            <div className="space-y-1.5">
              <Label>Company</Label>
              <Input {...form.register("company")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Avatar</Label>
            <ImageUpload
              value={form.watch("avatar")}
              onChange={(url) => form.setValue("avatar", url)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Review</Label>
            <Textarea rows={4} {...form.register("review")} />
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
      <PageHeader title="Testimonials" actionLabel="Add Testimonial" onAction={() => { resetForm(); setShowForm(true); }} />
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
