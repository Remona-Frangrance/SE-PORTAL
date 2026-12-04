"use client";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { registerStudent } from "@/actions/auth";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn w-full" disabled={pending}>
      {pending ? "Creating account…" : "Register & Enter Portal"}
    </button>
  );
}

export default function RegisterPage() {
  const [state, action] = useFormState(registerStudent, null);

  return (
    <main className="grid min-h-screen place-items-center px-4 py-8">
      <form
        action={action}
        className="w-full max-w-md space-y-4 overflow-hidden rounded-2xl border border-line bg-surface p-8 shadow-lg border-t-4 border-t-emerald-500"
      >
        <div>
          <span className="inline-block rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            Student Self-Registration · BET1CE12303
          </span>
          <h1 className="mt-2 text-xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-600 dark:from-indigo-300 dark:to-emerald-300 bg-clip-text text-transparent">
            Create Your Student Account
          </h1>
          <p className="text-sm text-muted">
            Register with your college email and roll number, and set your own password.
          </p>
        </div>

        <label className="block text-sm">
          Full Name
          <input name="name" type="text" required placeholder="e.g. Aarav Sharma" className="input mt-1" />
        </label>

        <label className="block text-sm">
          Roll Number / Enrollment No
          <input name="rollNo" type="text" required placeholder="e.g. 24BCE003" className="input mt-1" />
        </label>

        <label className="block text-sm">
          Email Address
          <input name="email" type="email" required autoComplete="email" placeholder="you@college.edu" className="input mt-1" />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            Password
            <input name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="Min 8 characters" className="input mt-1" />
          </label>
          <label className="block text-sm">
            Confirm Password
            <input name="confirmPassword" type="password" required minLength={8} autoComplete="new-password" placeholder="Re-enter password" className="input mt-1" />
          </label>
        </div>

        {state?.error && (
          <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-danger">
            {state.error}
          </p>
        )}

        <Submit />

        <div className="border-t border-line pt-3 text-center text-xs text-muted">
          Already registered or Faculty?{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Sign in here →
          </Link>
        </div>
      </form>
    </main>
  );
}
