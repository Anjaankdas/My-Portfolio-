import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { ProfileEditor } from "@/components/admin/editors";
import { ProfilePhotoForm } from "@/components/admin/forms";
import type { Profile } from "@/lib/content";

export default async function ProfilePage() {
  const session = await requireAdmin();
  const state = await getSectionState("profile");
  const draft = state.draft as Profile;
  const currentPhoto = draft.photoFileId ? `/files/${draft.photoFileId}` : draft.photo;
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold text-ink">Profile & Bio</h1>
      <section className="panel space-y-4 p-5">
        <h2 className="text-lg font-semibold text-ink">Profile photo</h2>
        <ProfilePhotoForm csrf={session.csrf} currentPhoto={currentPhoto} hasUploadedPhoto={Boolean(draft.photoFileId)} />
      </section>
      <ProfileEditor initial={draft} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
    </main>
  );
}
