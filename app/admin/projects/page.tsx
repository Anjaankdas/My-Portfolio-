import { requireAdmin } from "@/lib/auth";
import { getSectionState } from "@/lib/admin-data";
import { ProjectsEditor } from "@/components/admin/editors";
import { ProjectImageForm } from "@/components/admin/forms";
import type { ProjectItem } from "@/lib/content";

export default async function ProjectsPage() {
  const session = await requireAdmin();
  const state = await getSectionState("projects");
  const projects = state.draft as ProjectItem[];
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold text-ink">Projects</h1>
      <ProjectsEditor initial={projects} csrf={session.csrf} hasDraftChanges={state.hasDraftChanges} />
      <section className="panel p-5">
        <h2 className="mb-1 text-lg font-semibold text-ink">Upload project image</h2>
        <p className="mb-4 text-sm text-muted">
          Uploads go into the projects draft; publish above to make them live. Save any text edits first.
        </p>
        <ProjectImageForm csrf={session.csrf} projects={projects.map((p) => ({ slug: p.slug, title: p.title }))} />
      </section>
    </main>
  );
}
