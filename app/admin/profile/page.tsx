import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { ProfileEditor } from "@/components/admin/editors";
import type { Profile } from "@/lib/content";

export default async function ProfilePage() {
  const session = await requireAdmin();
  const state = await getSectionState("profile");
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold text-ink">Profile & Bio</h1>
      <ProfileEditor initial={state.draft as Profile} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
    </main>
  );
}
