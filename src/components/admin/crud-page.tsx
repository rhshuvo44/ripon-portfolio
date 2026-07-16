"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import { adminApi } from "@/lib/api-admin";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/shared/skeleton";

interface Column {
  key: string;
  label: string;
  render?: (value: any, item: any) => React.ReactNode;
}

interface CrudPageProps {
  title: string;
  apiPath: string;
  columns: Column[];
  idKey?: string;
  renderForm: (props: { item: any; onSave: () => void; onCancel: () => void }) => React.ReactNode;
}

export function CrudPage({ title, apiPath, columns, idKey = "_id", renderForm }: CrudPageProps) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.get<any>(apiPath + "?limit=1000");
      setItems(res.data ?? res);
    } catch {
      setError("Failed to load");
    } finally {
      setLoading(false);
    }
  }, [apiPath]);

  useEffect(() => { load(); }, [load]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this item?")) return;
    try {
      await adminApi.delete(`${apiPath}/${id}`);
      setItems((prev) => prev.filter((i: any) => i[idKey] !== id));
    } catch {
      setError("Delete failed");
    }
  }

  if (creating || editing) {
    return (
      <div>
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => { setCreating(false); setEditing(null); }}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="font-display text-xl">
            {creating ? `New ${title.slice(0, -1)}` : `Edit ${title.slice(0, -1)}`}
          </h2>
        </div>

        {renderForm({
          item: editing ?? {},
          onSave: () => {
            setCreating(false);
            setEditing(null);
            load();
          },
          onCancel: () => {
            setCreating(false);
            setEditing(null);
          },
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-xl">{title}</h2>
        <Button size="sm" className="rounded-full gap-1.5" onClick={() => setCreating(true)}>
          <Plus className="h-3.5 w-3.5" /> Add New
        </Button>
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="text-muted-foreground text-sm py-10 text-center">No items yet.</p>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {columns.map((col) => (
                  <th key={col.key} className="text-left font-mono text-xs uppercase tracking-wider text-muted-foreground px-4 py-3">
                    {col.label}
                  </th>
                ))}
                <th className="w-24 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item[idKey]} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {col.render ? col.render(item[col.key], item) : item[col.key] ?? "—"}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditing(item)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-400 hover:text-red-500" onClick={() => handleDelete(item[idKey])}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
