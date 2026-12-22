import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { NowEditor } from "@/components/admin/editors";
import type { NowItem } from "@/lib/content";

export default async function NowPage() {
  const session = await requireAdmin();
  const state = await getSectionState("now");
  return (
    <main className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Now</h1>
        <p className="mt-1 text-sm text-muted">Update the “updated” label in Settings when these change.</p>
      </div>
      <NowEditor initial={state.draft as NowItem[]} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
    </main>
  );
}
