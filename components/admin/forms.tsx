"use client";

import { useActionState } from "react";
import {
  changePasswordAction,
  loginAction,
  setupAction,
  removeCertificateAction,
  removeProfilePhotoAction,
  uploadCertificateAction,
  uploadCvAction,
  uploadProfilePhotoAction,
  uploadProjectImageAction,
} from "@/app/admin/actions";
import { StatusMessage, inputCls, labelCls } from "./ui";

const primaryBtn =
  "inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-signalstrong px-5 text-sm font-semibold text-white hover:opacity-90";

export function LoginForm({ setupDone }: { setupDone: boolean }) {
  const [state, action] = useActionState(loginAction, {});
  return (
    <form action={action} className="space-y-4">
      {setupDone && (
        <p role="status" className="rounded-lg border border-signal/50 bg-signalsoft px-4 py-3 text-sm text-ink">
          Admin account created. Sign in below — and remember to delete the ADMIN_SETUP_CODE secret in Cloudflare.
        </p>
      )}
      <StatusMessage state={state} />
      <label className="block">
        <span className={labelCls}>Email</span>
        <input name="email" type="email" required autoComplete="username" className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>Password</span>
        <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </label>
      <button type="submit" className={primaryBtn}>
        Sign in
      </button>
    </form>
  );
}

export function SetupForm() {
  const [state, action] = useActionState(setupAction, {});
  return (
    <form action={action} className="space-y-4">
      <StatusMessage state={state} />
      <label className="block">
        <span className={labelCls}>Setup code (from Cloudflare secret)</span>
        <input name="setupCode" type="password" required autoComplete="off" className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>Admin email</span>
        <input name="email" type="email" required autoComplete="username" className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>New password (12+ characters)</span>
        <input name="password" type="password" required autoComplete="new-password" className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>Confirm password</span>
        <input name="confirm" type="password" required autoComplete="new-password" className={inputCls} />
      </label>
      <button type="submit" className={primaryBtn}>
        Create admin account
      </button>
    </form>
  );
}

export function CvUploadForm({ csrf }: { csrf: string }) {
  const [state, action] = useActionState(uploadCvAction, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="csrf" value={csrf} />
      <StatusMessage state={state} />
      <label className="block">
        <span className={labelCls}>CV PDF (max 2 MB)</span>
        <input name="cv" type="file" accept="application/pdf" required className={inputCls} />
      </label>
      <button type="submit" className={primaryBtn}>
        Upload & publish CV
      </button>
    </form>
  );
}

export function ProjectImageForm({
  csrf,
  projects,
}: {
  csrf: string;
  projects: { slug: string; title: string }[];
}) {
  const [state, action] = useActionState(uploadProjectImageAction, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="csrf" value={csrf} />
      <StatusMessage state={state} />
      <label className="block">
        <span className={labelCls}>Project</span>
        <select name="slug" className={inputCls}>
          {projects.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={labelCls}>Image (PNG/JPEG/WebP/GIF, max 1 MB)</span>
        <input name="image" type="file" accept="image/png,image/jpeg,image/webp,image/gif" required className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>Alt text (required)</span>
        <input name="alt" type="text" required className={inputCls} placeholder="Describe the image" />
      </label>
      <button type="submit" className={primaryBtn}>
        Upload image to draft
      </button>
    </form>
  );
}

export function ChangePasswordForm({ csrf }: { csrf: string }) {
  const [state, action] = useActionState(changePasswordAction, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="csrf" value={csrf} />
      <StatusMessage state={state} />
      <label className="block">
        <span className={labelCls}>Current password</span>
        <input name="current" type="password" required autoComplete="current-password" className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>New password (12+ characters)</span>
        <input name="next" type="password" required autoComplete="new-password" className={inputCls} />
      </label>
      <label className="block">
        <span className={labelCls}>Confirm new password</span>
        <input name="confirm" type="password" required autoComplete="new-password" className={inputCls} />
      </label>
      <button type="submit" className={primaryBtn}>
        Change password
      </button>
    </form>
  );
}

export function ProfilePhotoForm({
  csrf,
  currentPhoto,
  hasUploadedPhoto,
}: {
  csrf: string;
  currentPhoto: string;
  hasUploadedPhoto: boolean;
}) {
  const [state, action] = useActionState(uploadProfilePhotoAction, {});
  const [removeState, removeAction] = useActionState(removeProfilePhotoAction, {});
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentPhoto}
          alt="Current profile photo preview"
          className="h-24 w-24 rounded-lg border border-linestrong object-cover"
        />
        <p className="text-sm text-muted">
          {hasUploadedPhoto
            ? "Showing the uploaded photo from the profile draft. Publish to make it live on the hero."
            : "Showing the static photo from the repository. Upload a new one to replace it."}
        </p>
      </div>
      <form action={action} className="space-y-4">
        <input type="hidden" name="csrf" value={csrf} />
        <StatusMessage state={state} />
        <label className="block">
          <span className={labelCls}>New photo (PNG/JPEG/WebP, max 1 MB)</span>
          <input name="photo" type="file" accept="image/png,image/jpeg,image/webp" required className={inputCls} />
        </label>
        <button type="submit" className={primaryBtn}>
          Upload photo to draft
        </button>
      </form>
      {hasUploadedPhoto && (
        <form action={removeAction} className="space-y-4">
          <input type="hidden" name="csrf" value={csrf} />
          <StatusMessage state={removeState} />
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-red-400 hover:text-red-300"
          >
            Remove uploaded photo (revert to static)
          </button>
        </form>
      )}
    </div>
  );
}

export type CertificateTarget = { value: string; label: string; hasFile: boolean };

export function CertificateUploadForm({
  csrf,
  targets,
}: {
  csrf: string;
  targets: CertificateTarget[];
}) {
  const [state, action] = useActionState(uploadCertificateAction, {});
  const [removeState, removeAction] = useActionState(removeCertificateAction, {});
  const withFile = targets.filter((t) => t.hasFile);
  return (
    <div className="space-y-6">
      <form action={action} className="space-y-4">
        <input type="hidden" name="csrf" value={csrf} />
        <StatusMessage state={state} />
        <label className="block">
          <span className={labelCls}>Achievement / certification</span>
          <select name="target" className={inputCls}>
            {targets.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
                {t.hasFile ? " (certificate uploaded)" : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Certificate file (PDF/PNG/JPEG/WebP, max 2 MB)</span>
          <input
            name="certificate"
            type="file"
            accept="application/pdf,image/png,image/jpeg,image/webp"
            required
            className={inputCls}
          />
        </label>
        <p className="text-sm text-muted">
          Uploads go to the draft. Publish the Achievements or Certifications section above to make the
          &ldquo;View certificate&rdquo; link live. Do not upload degree certificates, transcripts, or ID documents.
        </p>
        <button type="submit" className={primaryBtn}>
          Upload certificate to draft
        </button>
      </form>
      {withFile.length > 0 && (
        <form action={removeAction} className="space-y-4">
          <input type="hidden" name="csrf" value={csrf} />
          <StatusMessage state={removeState} />
          <label className="block">
            <span className={labelCls}>Remove uploaded certificate from</span>
            <select name="target" className={inputCls}>
              {withFile.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-red-400 hover:text-red-300"
          >
            Remove certificate from draft
          </button>
        </form>
      )}
    </div>
  );
}
