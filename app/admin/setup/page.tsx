import { notFound } from "next/navigation";
import { isSetupAvailable } from "@/lib/auth";
import { SetupForm } from "@/components/admin/forms";

export default async function SetupPage() {
  // Enabled only before the admin account exists AND while the
  // ADMIN_SETUP_CODE secret is set; otherwise it does not exist.
  if (!(await isSetupAvailable())) notFound();
  return (
    <main className="mx-auto max-w-md">
      <div className="panel p-6">
        <h1 className="mb-1 text-xl font-bold text-ink">Create your admin account</h1>
        <p className="mb-5 text-sm text-muted">
          One-time setup. Enter the setup code you saved as the ADMIN_SETUP_CODE secret in Cloudflare, then choose
          your admin email and password. Afterwards, delete that secret.
        </p>
        <SetupForm />
      </div>
    </main>
  );
}
