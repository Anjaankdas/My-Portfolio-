"use client";

import { useActionState, type ReactNode } from "react";
import { publishAction, saveDraftAction, type ActionState } from "@/app/admin/actions";

export const inputCls =
  "w-full rounded-lg border border-linestrong bg-bg2 px-3 py-2.5 text-sm text-ink placeholder:text-muted/60";
export const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-muted";

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <input type={type} className={inputCls} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="mt-1 block text-xs leading-relaxed text-muted">{hint}</span>}
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <textarea className={inputCls} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function LinesField({
  label,
  values,
  onChange,
  hint = "One per line.",
  rows = 4,
}: {
  label: string;
  values: string[];
  onChange: (v: string[]) => void;
  hint?: string;
  rows?: number;
}) {
  return (
    <TextAreaField
      label={label}
      rows={rows}
      hint={hint}
      value={values.join("\n")}
      onChange={(v) => onChange(v.split("\n").map((s) => s.trim()).filter(Boolean))}
    />
  );
}

export function CheckField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink">
      <input type="checkbox" className="h-4 w-4 accent-[#2f5fb3]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <select className={inputCls} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ItemControls({
  title,
  visible,
  onVisible,
  onMove,
  onDelete,
}: {
  title: string;
  visible: boolean;
  onVisible: (v: boolean) => void;
  onMove: (dir: -1 | 1) => void;
  onDelete: () => void;
}) {
  const btn = "inline-flex min-h-11 items-center rounded-lg border border-linestrong px-3 text-sm text-ink hover:border-signal hover:text-signal";
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <h3 className="mr-auto min-w-0 truncate text-base font-semibold text-ink">{title || "Untitled"}</h3>
      <CheckField label="Visible" checked={visible} onChange={onVisible} />
      <button type="button" className={btn} onClick={() => onMove(-1)} aria-label="Move up">
        ↑
      </button>
      <button type="button" className={btn} onClick={() => onMove(1)} aria-label="Move down">
        ↓
      </button>
      <button
        type="button"
        className={`${btn} hover:border-red-400 hover:text-red-300`}
        onClick={() => {
          if (confirm(`Delete "${title}"? This only changes the draft until you publish.`)) onDelete();
        }}
      >
        Delete
      </button>
    </div>
  );
}

export function StatusMessage({ state }: { state: ActionState }) {
  if (state.error)
    return (
      <p role="alert" className="rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-red-200">
        {state.error}
      </p>
    );
  if (state.message)
    return (
      <p role="status" className="rounded-lg border border-signal/50 bg-signalsoft px-4 py-3 text-sm text-ink">
        {state.message}
      </p>
    );
  return null;
}

/**
 * Wraps an editor: serializes current state as JSON and offers
 * Save draft / Preview / Publish.
 */
export function SectionForm({
  section,
  csrf,
  value,
  hasDraftChanges,
  children,
}: {
  section: string;
  csrf: string;
  value: unknown;
  hasDraftChanges: boolean;
  children: ReactNode;
}) {
  const [saveState, save] = useActionState(saveDraftAction, {});
  const [publishState, publish] = useActionState(publishAction, {});
  const state = publishState.error || publishState.message ? publishState : saveState;
  return (
    <form className="space-y-6">
      <input type="hidden" name="section" value={section} />
      <input type="hidden" name="csrf" value={csrf} />
      <input type="hidden" name="json" value={JSON.stringify(value)} />
      {hasDraftChanges && (
        <p className="rounded-lg border border-amber/50 bg-ambersoft px-4 py-3 text-sm text-ink">
          This section has unpublished draft changes.
        </p>
      )}
      <StatusMessage state={state} />
      {children}
      <div className="sticky bottom-0 flex flex-wrap gap-3 border-t border-line bg-bg/95 py-4">
        <button
          type="submit"
          formAction={save}
          className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
        >
          Save draft
        </button>
        <a
          href="/?preview=1"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-lg border border-linestrong px-5 text-sm font-semibold text-ink hover:border-signal hover:text-signal"
        >
          Preview draft
        </a>
        <button
          type="submit"
          formAction={publish}
          className="inline-flex min-h-11 items-center rounded-lg bg-signalstrong px-5 text-sm font-semibold text-white hover:opacity-90"
        >
          Publish
        </button>
      </div>
    </form>
  );
}

/** Reorder helper that also rewrites sortOrder 1..n. */
export function moveItem<T extends { sortOrder: number }>(items: T[], index: number, dir: -1 | 1): T[] {
  const next = [...items];
  const target = index + dir;
  if (target < 0 || target >= next.length) return items;
  [next[index], next[target]] = [next[target], next[index]];
  return next.map((item, i) => ({ ...item, sortOrder: i + 1 }));
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "item"
  );
}
