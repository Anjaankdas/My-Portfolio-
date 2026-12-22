import { redirect } from "next/navigation";
import { getSession, isSetupAvailable } from "@/lib/auth";
import { LoginForm } from "@/components/admin/forms";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ setup?: string }>;
}) {
  if (await getSession()) redirect("/admin");
  if (await isSetupAvailable()) redirect("/admin/setup");
  const { setup } = await searchParams;
  return (
    <main className="mx-auto max-w-md">
      <div className="panel p-6">
        <h1 className="mb-1 text-xl font-bold text-ink">Admin sign in</h1>
        <p className="mb-5 text-sm text-muted">Private area — only the site owner can sign in.</p>
        <LoginForm setupDone={setup === "done"} />
      </div>
    </main>
  );
}
