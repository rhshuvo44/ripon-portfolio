"use client";

import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/shared/skeleton";
import { Label } from "@/components/ui/label";
import { adminApi } from "@/lib/api-admin";
import { ImageUpload } from "@/components/admin/image-upload";

export default function ProfilePage() {
  const queryClient = useQueryClient();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["/profile"],
    queryFn: () => adminApi.get<any>("/profile"),
  });

  const updateMutation = useMutation({
    mutationFn: async (data: any) => adminApi.put("/profile", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/profile"] });
    },
  });

  const [message, setMessage] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [pwCurrent, setPwCurrent] = useState("");
  const [pwNew, setPwNew] = useState("");
  const [pwConfirm, setPwConfirm] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMessage, setPwMessage] = useState("");

  useEffect(() => {
    if (profile) {
      setAvatarUrl(profile.avatarUrl || "");
      setResumeUrl(profile.resumeUrl || "");
    }
  }, [profile]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      const form = e.currentTarget as HTMLFormElement;
      const data = new FormData(form);
      const payload: any = {};
      data.forEach((value, key) => {
        if (key === "longBio" || key === "socialLinks") return;
        payload[key] = value;
      });
      const longBioRaw = data.get("longBio") as string;
      payload.longBio = longBioRaw.split("\n").filter(Boolean);
      payload.yearsExperience = Number(payload.yearsExperience) || 0;
      payload.projectsCompleted = Number(payload.projectsCompleted) || 0;
      payload.clientsServed = Number(payload.clientsServed) || 0;
      payload.avatarUrl = avatarUrl;
      payload.resumeUrl = resumeUrl;
      await updateMutation.mutateAsync(payload);
      setMessage("Saved successfully");
    } catch {
      setMessage("Failed to save");
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (pwNew !== pwConfirm) {
      setPwMessage("Passwords do not match");
      return;
    }
    setPwSaving(true);
    setPwMessage("");
    try {
      await adminApi.post("/auth/change-password", { currentPassword: pwCurrent, newPassword: pwNew });
      setPwMessage("Password changed successfully");
      setPwCurrent("");
      setPwNew("");
      setPwConfirm("");
    } catch (err) {
      setPwMessage(err instanceof Error ? err.message : "Failed to change password");
    } finally {
      setPwSaving(false);
    }
  }

  if (isLoading) return <Skeleton className="h-96 rounded-xl" />;
  if (!profile) return <p className="text-muted-foreground">No profile found.</p>;

  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-xl mb-6">Edit Profile</h2>

        {message && (
          <p className={`text-sm mb-4 ${message.includes("Failed") ? "text-red-500" : "text-signal-500"}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSave} className="max-w-2xl space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Name</Label>
              <Input name="name" defaultValue={profile.name} />
            </div>
            <div className="space-y-1.5">
              <Label>Designation</Label>
              <Input name="designation" defaultValue={profile.designation} />
            </div>
            <div className="space-y-1.5">
              <Label>First Name</Label>
              <Input name="firstName" defaultValue={profile.firstName} />
            </div>
            <div className="space-y-1.5">
              <Label>Last Name</Label>
              <Input name="lastName" defaultValue={profile.lastName} />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input name="email" defaultValue={profile.email} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input name="phone" defaultValue={profile.phone} />
            </div>
            <div className="space-y-1.5">
              <Label>Location</Label>
              <Input name="location" defaultValue={profile.location} />
            </div>
            <div className="space-y-1.5">
              <Label>Availability</Label>
              <Input name="availability" defaultValue={profile.availability} />
            </div>
            <div className="space-y-1.5">
              <Label>Response Time</Label>
              <Input name="responseTime" defaultValue={profile.responseTime} />
            </div>
            <div className="space-y-1.5">
              <Label>Tagline</Label>
              <Input name="tagline" defaultValue={profile.tagline} />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label>Avatar</Label>
              <ImageUpload
                type="avatar"
                value={avatarUrl}
                onChange={setAvatarUrl}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Resume</Label>
              <ImageUpload
                type="resume"
                value={resumeUrl}
                onChange={setResumeUrl}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Bio</Label>
            <Textarea name="bio" defaultValue={profile.bio} rows={3} />
          </div>

          <div className="space-y-1.5">
            <Label>Long Bio (one paragraph per line)</Label>
            <Textarea name="longBio" defaultValue={(profile.longBio ?? []).join("\n")} rows={5} />
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <Label>Years Experience</Label>
              <Input name="yearsExperience" type="number" defaultValue={profile.yearsExperience} />
            </div>
            <div className="space-y-1.5">
              <Label>Projects Completed</Label>
              <Input name="projectsCompleted" type="number" defaultValue={profile.projectsCompleted} />
            </div>
            <div className="space-y-1.5">
              <Label>Clients Served</Label>
              <Input name="clientsServed" type="number" defaultValue={profile.clientsServed} />
            </div>
          </div>

          <Button type="submit" className="rounded-full" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? "Saving..." : "Save Profile"}
          </Button>
        </form>
      </div>

      <div className="border-t border-border pt-10">
        <h2 className="font-display text-xl mb-6">Change Password</h2>

        {pwMessage && (
          <p className={`text-sm mb-4 ${pwMessage.includes("Failed") || pwMessage.includes("incorrect") || pwMessage.includes("match") ? "text-red-500" : "text-signal-500"}`}>
            {pwMessage}
          </p>
        )}

        <form onSubmit={handleChangePassword} className="max-w-sm space-y-5">
          <div className="space-y-1.5">
            <Label>Current Password</Label>
            <Input type="password" value={pwCurrent} onChange={(e) => setPwCurrent(e.target.value)} required placeholder="••••••••" />
          </div>
          <div className="space-y-1.5">
            <Label>New Password</Label>
            <Input type="password" value={pwNew} onChange={(e) => setPwNew(e.target.value)} required placeholder="••••••••" />
          </div>
          <div className="space-y-1.5">
            <Label>Confirm New Password</Label>
            <Input type="password" value={pwConfirm} onChange={(e) => setPwConfirm(e.target.value)} required placeholder="••••••••" />
          </div>
          <Button type="submit" className="rounded-full" disabled={pwSaving}>
            {pwSaving ? "Changing..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
