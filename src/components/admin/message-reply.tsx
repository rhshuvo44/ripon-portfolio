"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Send, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { adminApi } from "@/lib/api-admin";

interface MessageReplyProps {
  messageId: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  onClose: () => void;
}

export function MessageReply({
  messageId,
  recipientEmail,
  recipientName,
  subject,
  onClose,
}: MessageReplyProps) {
  const queryClient = useQueryClient();
  const [reply, setReply] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      await adminApi.post(`/messages/${messageId}/reply`, { reply });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/messages"] });
      onClose();
    },
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!reply.trim()) return;
    await mutation.mutateAsync();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl mx-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg">Reply to {recipientName}</h3>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mb-4">
          To: <span className="text-foreground">{recipientEmail}</span>
          {subject && <> &middot; Subject: <span className="text-foreground">{subject}</span></>}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="reply">Your reply</Label>
            <Textarea
              id="reply"
              rows={6}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write your reply..."
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!reply.trim() || mutation.isPending}>
              {mutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Send Reply
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
