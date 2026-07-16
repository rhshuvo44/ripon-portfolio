"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Mail, Trash2, CheckCheck, Reply } from "lucide-react";
import { adminApi } from "@/lib/api-admin";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/shared/skeleton";
import { MessageReply } from "@/components/admin/message-reply";

export default function MessagesPage() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<any | null>(null);
  const [replyTo, setReplyTo] = useState<any | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["/messages"],
    queryFn: async () => {
      const res = await adminApi.get<any>("/messages?limit=1000");
      return res.data ?? res;
    },
  });

  const messages = data ?? [];

  const toggleMutation = useMutation({
    mutationFn: async ({ id, read }: { id: string; read: boolean }) => {
      await adminApi.patch(`/messages/${id}`, { read });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/messages"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/messages/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/messages"] });
    },
  });

  async function toggleRead(msg: any) {
    await toggleMutation.mutateAsync({ id: msg._id || msg.id, read: !msg.read });
    setSelected((prev: any) =>
      prev && (prev._id || prev.id) === (msg._id || msg.id)
        ? { ...prev, read: !prev.read }
        : prev
    );
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this message?")) return;
    await deleteMutation.mutateAsync(id);
    setSelected(null);
  }

  if (isLoading) return <Skeleton className="h-96 rounded-xl" />;

  return (
    <div>
      <h2 className="font-display text-xl mb-6">Messages</h2>

      <div className="grid lg:grid-cols-[1fr_1.5fr] gap-6">
        <div className="space-y-2">
          {messages.length === 0 && (
            <p className="text-muted-foreground text-sm py-10 text-center">
              No messages yet.
            </p>
          )}

          {messages.map((msg: any) => {
            const msgId = msg._id || msg.id;
            return (
              <button
                key={msgId}
                onClick={() => setSelected(msg)}
                className={`w-full text-left rounded-xl border p-4 transition-colors hover:border-signal-500/40 ${
                  selected && (selected._id || selected.id) === msgId
                    ? "border-signal-500/40 bg-card"
                    : "border-border bg-card/50"
                } ${!msg.read ? "border-l-4 border-l-signal-500" : ""}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{msg.name}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {msg.email}
                </p>
                <p className="text-xs text-muted-foreground truncate mt-1">
                  {msg.subject || "(no subject)"}
                </p>
              </button>
            );
          })}
        </div>

        <div>
          {selected ? (
            <div className="rounded-xl border border-border bg-card/50 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-lg">{selected.name}</h3>
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-sm text-signal-500 hover:underline"
                  >
                    {selected.email}
                  </a>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => setReplyTo(selected)}
                    title="Reply"
                  >
                    <Reply className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => toggleRead(selected)}
                    title={
                      selected.read ? "Mark unread" : "Mark read"
                    }
                  >
                    <CheckCheck
                      className={`h-4 w-4 ${
                        selected.read
                          ? "text-muted-foreground"
                          : "text-signal-500"
                      }`}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-400"
                    onClick={() =>
                      handleDelete(selected._id || selected.id)
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {selected.subject && (
                <p className="text-sm font-medium mb-4">
                  Subject: {selected.subject}
                </p>
              )}

              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </p>

              {selected.reply && (
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-xs font-mono text-signal-500 mb-2">
                    Your reply sent{" "}
                    {selected.repliedAt
                      ? new Date(selected.repliedAt).toLocaleString()
                      : ""}
                  </p>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap bg-muted/30 rounded-lg p-4">
                    {selected.reply}
                  </p>
                </div>
              )}

              <p className="font-mono text-[11px] text-muted-foreground mt-6">
                Received: {new Date(selected.createdAt).toLocaleString()}
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card/50 p-6 flex items-center justify-center h-48">
              <div className="text-center">
                <Mail className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  Select a message to view
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {replyTo && (
        <MessageReply
          messageId={replyTo._id || replyTo.id}
          recipientEmail={replyTo.email}
          recipientName={replyTo.name}
          subject={replyTo.subject || "Contact"}
          onClose={() => setReplyTo(null)}
        />
      )}
    </div>
  );
}
