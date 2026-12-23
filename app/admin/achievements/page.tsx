import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { AchievementsEditor, CertificationsEditor } from "@/components/admin/editors";
import { CertificateUploadForm } from "@/components/admin/forms";
import type { Achievement, Certification } from "@/lib/content";

export default async function AchievementsPage() {
  const session = await requireAdmin();
  const achievements = await getSectionState("achievements");
  const certifications = await getSectionState("certifications");
  const certificateTargets = [
    ...(achievements.draft as Achievement[]).map((a) => ({
      value: `achievements:${a.slug}`,
      label: `Achievement — ${a.title}`,
      hasFile: Boolean(a.certificateFileId),
    })),
    ...(certifications.draft as Certification[]).map((c) => ({
      value: `certifications:${c.slug}`,
      label: `Certification — ${c.title}`,
      hasFile: Boolean(c.certificateFileId),
    })),
  ];
  return (
    <main className="space-y-10">
      <section className="space-y-6">
        <h1 className="text-2xl font-bold text-ink">Achievements</h1>
        <AchievementsEditor
          initial={achievements.draft as Achievement[]}
          csrf={session.csrf}
          hasDraftChanges={achievements.hasDraftChanges}
        />
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-ink">Certifications & Learning</h2>
        <CertificationsEditor
          initial={certifications.draft as Certification[]}
          csrf={session.csrf}
          hasDraftChanges={certifications.hasDraftChanges}
        />
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-ink">Certificate files</h2>
        <div className="panel p-5">
          <CertificateUploadForm csrf={session.csrf} targets={certificateTargets} />
        </div>
      </section>
    </main>
  );
}
