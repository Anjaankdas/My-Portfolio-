import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { SkillsEditor } from "@/components/admin/editors";
import type { SkillGroupItem } from "@/lib/content";

export default async function SkillsPage() {
  const session = await requireAdmin();
  const state = await getSectionState("skills");
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold text-ink">Skills</h1>
      <SkillsEditor initial={state.draft as SkillGroupItem[]} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
    </main>
  );
}
