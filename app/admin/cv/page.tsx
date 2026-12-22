import { requireAdmin } from "@/lib/auth";
import { getSectionState, listFiles } from "@/lib/admin-data";
import { CvUploadForm } from "@/components/admin/forms";
import type { Profile } from "@/lib/content";

export default async function CvPage() {
  const session = await requireAdmin();
  const state = await getSectionState("profile");
  const profile = state.published as Profile;
  const uploads = await listFiles("cv");
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold text-ink">CV</h1>
      <section className="panel space-y-3 p-5">
        <h2 className="text-lg font-semibold text-ink">Current CV</h2>
        <p className="text-sm text-muted">
          {profile.cvFileId
            ? "Visitors download your uploaded PDF."
            : "Visitors download the static /cv.pdf from the repository."}
        </p>
        <a
          href={profile.cvFileId ? `/files/${profile.cvFileId}` : "/cv.pdf"}
          className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
        >
          Download current CV
        </a>
        {uploads.length > 0 && (
          <ul className="space-y-1 text-sm text-muted">
            {uploads.map((f) => (
              <li key={f.id}>
                {f.filename} · {Math.round(f.size / 1024)} KB · {new Date(f.created_at).toLocaleString()}
                {profile.cvFileId === f.id ? " · live" : ""}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="panel p-5">
        <h2 className="mb-4 text-lg font-semibold text-ink">Upload new CV</h2>
        <CvUploadForm csrf={session.csrf} />
      </section>
    </main>
  );
}
