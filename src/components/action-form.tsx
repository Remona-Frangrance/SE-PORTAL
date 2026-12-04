"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

type ActionResult = { ok?: boolean; error?: string; message?: string } | void;

export function ActionForm({
  action,
  children,
  className,
  successMessage = "Saved successfully!",
  resetOnSuccess = false,
  successLink,
}: {
  action: (formData: FormData) => Promise<ActionResult>;
  children: React.ReactNode;
  className?: string;
  successMessage?: string;
  resetOnSuccess?: boolean;
  successLink?: { href: string; label: string };
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const nativeEvt = e.nativeEvent as SubmitEvent | undefined;
    const submitter = nativeEvt?.submitter as HTMLElement | null;

    let fd: FormData;
    try {
      fd = submitter ? new FormData(form, submitter) : new FormData(form);
    } catch {
      fd = new FormData(form);
      if (submitter instanceof HTMLButtonElement && submitter.name) {
        fd.set(submitter.name, submitter.value);
      }
    }

    setBusy(true);
    setStatus(null);
    try {
      const res = await action(fd);
      if (res && typeof res === "object" && "error" in res && res.error) {
        setStatus({ ok: false, text: String(res.error) });
      } else {
        const msg =
          res && typeof res === "object" && "message" in res && res.message
            ? String(res.message)
            : successMessage;
        setStatus({ ok: true, text: msg });
        if (resetOnSuccess) {
          formRef.current?.reset();
        }
        router.refresh();
      }
    } catch (err: any) {
      if (typeof err?.digest === "string" && err.digest.startsWith("NEXT_REDIRECT")) {
        throw err;
      }
      setStatus({
        ok: false,
        text: err?.message || "Action failed. Please check your input and try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      aria-busy={busy}
      className={`${className ?? ""} ${busy ? "opacity-80 pointer-events-none" : ""}`}
    >
      {children}
      {busy && (
        <div className="col-span-full flex items-center gap-2 text-xs font-medium text-brand">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          <span>Submitting...</span>
        </div>
      )}
      {status && (
        <div
          className={`col-span-full flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
            status.ok
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {status.ok ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> : <AlertCircle className="h-3.5 w-3.5 shrink-0" />}
            {status.text}
          </span>
          {status.ok && successLink && (
            <Link href={successLink.href} prefetch={false} className="underline font-semibold hover:opacity-80">
              {successLink.label}
            </Link>
          )}
        </div>
      )}
    </form>
  );
}

export function ActionButton({
  action,
  children,
  className = "btn-ghost text-xs",
  pendingLabel = "Updating...",
}: {
  action: () => Promise<ActionResult>;
  children: React.ReactNode;
  className?: string;
  pendingLabel?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onClick() {
    if (busy) return;
    setBusy(true);
    setErr(null);
    try {
      const res = await action();
      if (res && typeof res === "object" && "error" in res && res.error) {
        setErr(String(res.error));
      } else {
        router.refresh();
      }
    } catch (e: any) {
      setErr(e?.message || "Action failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <button type="button" onClick={onClick} disabled={busy} className={className}>
        {busy ? (
          <span className="inline-flex items-center gap-1">
            <Loader2 className="h-3 w-3 animate-spin" />
            {pendingLabel}
          </span>
        ) : (
          children
        )}
      </button>
      {err && <span className="text-[11px] text-rose-600 dark:text-rose-400">{err}</span>}
    </span>
  );
}
