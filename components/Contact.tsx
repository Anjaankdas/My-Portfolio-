"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import type { Profile } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "./icons";

export function ContactForm({ profile }: { profile: Profile }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const [errorText, setErrorText] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    setErrorText("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          botcheck: data.get("botcheck") ? true : undefined,
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.ok) {
        setState("ok");
        form.reset();
      } else {
        setErrorText(
          typeof json?.error === "string" && json.error
            ? json.error
            : "Something went wrong. Please email me directly."
        );
        setState("error");
      }
    } catch {
      setErrorText("Something went wrong. Please email me directly.");
      setState("error");
    }
  }

  const input =
    "w-full rounded-lg border border-line bg-bg2 px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-[var(--signal)]";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <div className="panel flex flex-col justify-between gap-8 p-6">
        <div>
          <p className="font-display text-2xl font-semibold leading-snug">Have a project, role or idea in mind?</p>
          <p className="mt-3 text-muted">I usually reply within a day or two.</p>
        </div>
        <ul className="space-y-4 text-[15px]">
          <li>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-signal">
              <Mail className="h-5 w-5 text-signal" /> {profile.email}
            </a>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-signal" /> {profile.location}
          </li>
          <li className="flex gap-3 pt-2">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-lg border border-line transition-colors hover:border-[var(--signal)] hover:text-signal">
              <GithubIcon />
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-lg border border-line transition-colors hover:border-[var(--signal)] hover:text-signal">
                <LinkedinIcon />
              </a>
            )}
          </li>
        </ul>
      </div>

      <form onSubmit={onSubmit} className="panel space-y-4 p-6">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">Name</span>
            <input name="name" required maxLength={80} className={input} placeholder="Your name" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">Email</span>
            <input name="email" type="email" required maxLength={120} className={input} placeholder="you@example.com" />
          </label>
        </div>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">Message</span>
          <textarea name="message" required rows={5} maxLength={2000} className={`${input} resize-y`} placeholder="Tell me a little about it…" />
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={state === "sending"}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-signalstrong px-5 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <Send className="h-4 w-4" /> {state === "sending" ? "Sending…" : "Send message"}
          </button>
          {state === "ok" && (
            <span className="inline-flex items-center gap-2 text-sm text-ok" role="status">
              <CheckCircle2 className="h-4 w-4" /> Message sent. Thank you — I will reply by email.
            </span>
          )}
          {state === "error" && (
            <span className="inline-flex items-center gap-2 text-sm text-amber" role="alert">
              <AlertCircle className="h-4 w-4" /> {errorText || "Something went wrong. Please email me directly."}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
