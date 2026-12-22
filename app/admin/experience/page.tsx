import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { ExperienceEditor } from "@/components/admin/editors";
import type { ExperienceItem } from "@/lib/content";

export default async function ExperiencePage() {
  const session = await requireAdmin();
  const state = await getSectionState("experience");
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold text-ink">Experience</h1>
      <ExperienceEditor initial={state.draft as ExperienceItem[]} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
    </main>
  );
}
